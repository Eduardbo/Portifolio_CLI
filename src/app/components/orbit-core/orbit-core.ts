import { Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-orbit-core',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  template: `
    @if (link()) {
      <a [routerLink]="link()" class="core-target" [attr.aria-label]="label()">
        <ng-container [ngTemplateOutlet]="body" />
      </a>
    } @else {
      <div class="core-target">
        <ng-container [ngTemplateOutlet]="body" />
      </div>
    }

    <ng-template #body>
      <div class="core-frame">
        <!-- Cantoneiras de mira do núcleo -->
        <span class="bracket tl">&#x250C;</span>
        <span class="bracket tr">&#x2510;</span>
        <span class="bracket bl">&#x2514;</span>
        <span class="bracket br">&#x2518;</span>

        <img
          src="/assets/globo.png"
          alt="Core Station Globe"
          class="core-globe crt-glow-amber"
        />
      </div>

      <!-- Etiqueta técnica ao lado do núcleo -->
      <div class="core-readout">
        <span class="c-sector">{{ sectorLabel() }}:</span>
        <span class="c-title">{{ label() }}</span>
      </div>
    </ng-template>
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      z-index: 4;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;

      --phosphor: #39ff14;
      --phosphor-dim: rgba(57, 255, 20, 0.5);
      --amber: #ffbf00;
      --mono: ui-monospace, SFMono-Regular, Menlo, monospace;
    }

    .core-target {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: auto;
      cursor: pointer;
    }

    .core-target:focus-visible { outline: none; }

    .core-frame {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 9rem;
      height: 9rem;
    }

    .core-globe {
      width: 7rem;
      height: 7rem;
      object-fit: contain;
      user-select: none;
    }

    .bracket {
      position: absolute;
      font-family: var(--mono);
      font-size: 1rem;
      line-height: 1;
      color: var(--phosphor);
      opacity: 0.7;
      transition: opacity 0.12s ease, transform 0.12s ease;
      text-shadow: 0 0 6px rgba(57, 255, 20, 0.7);
      pointer-events: none;
    }

    .bracket.tl { top: 8px; left: 8px; }
    .bracket.tr { top: 8px; right: 8px; }
    .bracket.bl { bottom: 8px; left: 8px; }
    .bracket.br { bottom: 8px; right: 8px; }

    .core-target:hover .bracket,
    .core-target:focus-visible .bracket {
      opacity: 1;
      transform: scale(1.08);
    }

    .core-readout {
      position: absolute;
      left: calc(100% + 10px);
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      gap: 2px;
      white-space: nowrap;
      font-family: var(--mono);
      opacity: 0.85;
      transition: opacity 0.15s ease;
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.3);
    }

    .core-target:hover .core-readout,
    .core-target:focus-visible .core-readout { opacity: 1; }

    .c-sector {
      font-size: 0.6875rem;
      font-weight: 700;
      letter-spacing: 0.2em;
      color: var(--phosphor);
    }

    .c-title {
      font-size: 0.875rem;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: var(--amber);
    }
  `,
})
export class OrbitCore {
  readonly label = input<string>('HOME / ABOUT');
  readonly sectorLabel = input<string>('CORE_STATION');
  readonly link = input<string>('');
}
