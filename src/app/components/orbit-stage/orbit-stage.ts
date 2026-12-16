import { Component, input } from '@angular/core';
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
 */
@Component({
  selector: 'app-orbit-stage',
  standalone: true,
  imports: [forwardRef(() => OrbitFieldComponent)],
  template: `
    <main class="stage">
      <div class="tactical-grid" aria-hidden="true"></div>
      <app-orbit-field [tracks]="tracks()" [flatten]="flatten()" class="field-layer" />

      <div class="content-layer">
        <ng-content />
      </div>
    </main>
  `,
  styles: `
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
  `,
})
export class OrbitStageComponent {
  tracks = input<OrbitTrack[]>([]);
  flatten = input<number>(0.62);
}
