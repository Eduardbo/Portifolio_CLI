import { Component, computed, input, signal } from '@angular/core';
import { OrbitFieldComponent } from '../orbit-field/orbit-field';

interface OrbitTrack {
  radius: number;
  style: 'dashed' | 'solid';
}

/**
 * Palco orbital reutilizável. Entrega a base visual consistente para TODAS as
 * rotas: fundo CRT verde-fósforo, grade tática suavizada e os anéis
 * circulares de fundo (orbit-field).
 *
 * O conteúdo de cada rota (núcleo, nós, satélites, textos) é projetado via
 * <ng-content>, ficando acima das camadas de fundo.
 *
 * Zoom: a camada orbital (anéis + conteúdo) é escalada via transform:scale().
 * Como o transform-origin é o centro e o núcleo já vive no centro do palco, o
 * zoom cresce/encolhe a partir do núcleo, mantendo-o sempre centralizado.
 * Controles: botões +/−, teclado (+ − 0) e roda do mouse.
 */
@Component({
  selector: 'app-orbit-stage',
  standalone: true,
  imports: [OrbitFieldComponent],
  // Teclado global: + aproxima, - afasta, 0 reseta.
  host: {
    '(document:keydown.+)': 'zoomIn()',
    '(document:keydown.=)': 'zoomIn()',
    '(document:keydown.-)': 'zoomOut()',
    '(document:keydown.0)': 'resetZoom()',
  },
  template: `
    <main class="stage" (wheel)="onWheel($event)">
      <div class="tactical-grid" aria-hidden="true"></div>

      <!-- Camada que recebe o zoom. Centro coincide com o centro do palco,
           então o scale mantém o núcleo central. -->
      <div class="zoom-layer" [style.transform]="'scale(' + zoom() + ')'">
        <app-orbit-field [tracks]="tracks()" [flatten]="flatten()" class="field-layer" />

        <div class="content-layer">
          <ng-content />
        </div>
      </div>

      <!-- Camada de HUD (heads-up display) projetada via <ng-content> | Fixada na tela -->
      <div class="hud-layer">
          <ng-content select="app-orbit-hud" />
        </div> 

      <!-- Controles de zoom (fixos, fora da camada escalada) -->
      <div class="zoom-controls" role="group" aria-label="Controle de zoom">
        <button type="button" (click)="zoomOut()" aria-label="Afastar (zoom out)">&minus;</button>
        <span class="zoom-readout">{{ zoomPercent() }}%</span>
        <button type="button" (click)="zoomIn()" aria-label="Aproximar (zoom in)">+</button>
        <button type="button" class="reset" (click)="resetZoom()" aria-label="Resetar zoom">
          RST
        </button>
      </div>
    </main>
  `,
  styles: `
    .hud-layer {
      position: absolute;
      inset: 0;
      z-index: 6;
      pointer-events: none;
    }
    .stage {
      position: relative;
      min-height: 100vh;
      overflow: hidden;
      background:
        radial-gradient(
          circle at center,
          var(--bg-crt-core) 0%,
          var(--bg-crt) 70%,
          var(--bg-crt-deep) 100%
        );
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* Malha tática discreta de radar, suavizada nas bordas */
    .tactical-grid {
      position: absolute;
      inset: 0;
      z-index: 0;
      pointer-events: none;
      background-image:
        linear-gradient(var(--phosphor-grid) 1px, transparent 1px),
        linear-gradient(90deg, var(--phosphor-grid) 1px, transparent 1px);
      background-size: 48px 48px;
      mask-image: radial-gradient(circle at center, #000 35%, transparent 82%);
      -webkit-mask-image: radial-gradient(circle at center, #000 35%, transparent 82%);
    }

    .zoom-layer {
      position: absolute;
      inset: 0;
      z-index: 1;
      transform-origin: center center;
      /* Suaviza as mudanças de nível de zoom */
      transition: transform 0.18s ease-out;
      will-change: transform;
    }

    .field-layer {
      z-index: 1;
    }

    .content-layer {
      position: absolute;
      inset: 0;
      z-index: 2;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .zoom-controls {
      position: absolute;
      right: 20px;
      bottom: 20px;
      z-index: 6;
      display: flex;
      align-items: center;
      gap: 6px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }

    .zoom-controls button {
      min-width: 34px;
      height: 34px;
      padding: 0 8px;
      background: rgba(0, 0, 0, 0.45);
      border: 1px solid var(--phosphor-dim, rgba(57, 255, 20, 0.5));
      border-radius: 4px;
      color: var(--phosphor, #39ff14);
      font-family: inherit;
      font-size: 1rem;
      line-height: 1;
      cursor: pointer;
      text-shadow: 0 0 6px rgba(57, 255, 20, 0.5);
      transition: background 0.12s ease, border-color 0.12s ease;
    }

    .zoom-controls button:hover {
      background: rgba(57, 255, 20, 0.12);
      border-color: var(--phosphor, #39ff14);
    }

    .zoom-controls button:focus-visible {
      outline: 1px solid var(--amber, #ffbf00);
      outline-offset: 2px;
    }

    .zoom-controls button.reset {
      font-size: 0.7rem;
      letter-spacing: 0.1em;
    }

    .zoom-readout {
      min-width: 48px;
      text-align: center;
      font-size: 0.75rem;
      letter-spacing: 0.08em;
      color: var(--amber, #ffbf00);
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.4);
    }

    @media (prefers-reduced-motion: reduce) {
      .zoom-layer { transition: none; }
    }
  `,
})
export class OrbitStageComponent {
  tracks = input<OrbitTrack[]>([]);
  flatten = input<number>(0.62);

  // Limites e passo do zoom.
  protected readonly minZoom = 0.5;
  protected readonly maxZoom = 2.5;
  private readonly step = 0.15;

  // Nível de zoom atual (1 = 100%).
  protected readonly zoom = signal(1);
  protected readonly zoomPercent = computed(() => Math.round(this.zoom() * 100));

  zoomIn(): void {
    this.setZoom(this.zoom() + this.step);
  }

  zoomOut(): void {
    this.setZoom(this.zoom() - this.step);
  }

  resetZoom(): void {
    this.setZoom(1);
  }

  onWheel(ev: WheelEvent): void {
    ev.preventDefault();
    // deltaY < 0 => roda para cima => aproximar.
    this.setZoom(this.zoom() + (ev.deltaY < 0 ? this.step : -this.step));
  }

  private setZoom(value: number): void {
    const clamped = Math.min(this.maxZoom, Math.max(this.minZoom, value));
    // Arredonda para evitar lixo de ponto flutuante (ex.: 1.0499999).
    this.zoom.set(Math.round(clamped * 100) / 100);
  }
}
