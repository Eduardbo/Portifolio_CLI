import { Component, computed, input } from '@angular/core';

interface OrbitTrack {
  radius: number;
  style: 'dashed' | 'solid';
}

/**
 * Camada puramente visual: desenha anéis OVAIS (elipses horizontais, mais
 * largas que altas) concêntricos centrados no núcleo. Plano, sem perspectiva
 * 3D — apenas achatamento vertical via `flatten`.
 */
@Component({
  selector: 'app-orbit-field',
  standalone: true,
  template: `
    @for (t of resolved(); track $index) {
      <div
        class="track"
        [class.dashed]="t.style === 'dashed'"
        [class.solid]="t.style === 'solid'"
        [style.width.px]="t.radius * 2"
        [style.height.px]="t.radius * 2 * flatten()"
      ></div>
    }
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .track {
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      border-radius: 50%;
    }

    .track.dashed {
      border: 1px dashed var(--phosphor-dim);
      box-shadow:
        0 0 10px rgba(57, 255, 20, 0.06),
        inset 0 0 24px rgba(57, 255, 20, 0.04);
    }

    .track.solid {
      border: 1px solid var(--emerald-faint);
      box-shadow: 0 0 8px rgba(57, 255, 20, 0.04);
    }
  `,
})
export class OrbitFieldComponent {
  tracks = input<OrbitTrack[]>([]);
  // Achatamento vertical dos anéis (1 = círculo; <1 = ovo horizontal).
  flatten = input<number>(0.62);

  resolved = computed<OrbitTrack[]>(() => this.tracks());
}
