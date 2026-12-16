import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-orbit-satellite',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div
      class="orbit-plane"
      [style.transform]="'rotate(' + tilt() + 'deg)'"
    >
      <!-- Linha pontilhada: elipse rx x ry, centrada no plano -->
      <div
        class="orbit-ring"
        [style.width.px]="rx() * 2"
        [style.height.px]="ry() * 2"
      ></div>

      <!-- Satélite: percorre a borda da MESMA elipse via offset-path -->
      <div
        class="satellite-runner"
        [class.reverse]="reverse()"
        [style.width.px]="size()"
        [style.height.px]="size()"
        [style.margin-left.px]="-size() / 2"
        [style.margin-top.px]="-size() / 2"
        [style.offset-path]="ellipsePath()"
        [style.animation-duration.s]="duration()"
      >
        <!-- Contra-rotação do tilt para a imagem ficar sempre reta -->
        <div
          class="satellite-upright"
          [style.transform]="'rotate(' + (-tilt()) + 'deg)'"
        >
          @if (link()) {
            <a
              [routerLink]="link()"
              class="satellite-link"
              [attr.aria-label]="label()"
            >
              <img
                [src]="imageSrc()"
                alt="Artificial Satellite"
                class="satellite-sprite"
                [style.width.px]="size()"
                [style.height.px]="size()"
              />
            </a>
          } @else {
            <img
              [src]="imageSrc()"
              alt="Artificial Satellite"
              class="satellite-sprite"
              [style.width.px]="size()"
              [style.height.px]="size()"
            />
          }
          <span class="satellite-label">
            {{ label() }}
          </span>
        </div>
      </div>
    </div>
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;
    }

    .satellite-link {
      display: block;
      pointer-events: auto;
      cursor: pointer;
    }

    .satellite-link:focus-visible {
      outline: 2px solid rgba(103, 232, 249, 0.8);
      outline-offset: 3px;
      border-radius: 4px;
    }

    .orbit-plane {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .orbit-ring {
      position: relative;
      border-radius: 50%;
      border: 1px dashed rgba(103, 232, 249, 0.45);
    }

    .satellite-runner {
      position: absolute;
      top: 50%;
      left: 50%;
      /* offset-path define a elipse; offset-distance anima a posição.
         offset-rotate: 0deg mantém o runner sem girar pela tangente. */
      offset-rotate: 0deg;
      offset-distance: 0%;
      animation: orbit-travel linear infinite;
      animation-duration: inherit;
      will-change: offset-distance;
    }

    .satellite-runner.reverse {
      animation-direction: reverse;
    }

    .satellite-upright {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .satellite-label {
      position: absolute;
      top: 100%;
      left: 50%;
      transform: translateX(-50%);
      margin-top: 0.25rem;
      opacity: 0;
      transition: opacity 0.15s ease;
      white-space: nowrap;
      pointer-events: none;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.1em;
      color: #67e8f9;
    }

    .satellite-upright:hover .satellite-label {
      opacity: 1;
    }

    .satellite-sprite {
      display: block;
      object-fit: contain;
      user-select: none;
    }

    @keyframes orbit-travel {
      from {
        offset-distance: 0%;
      }
      to {
        offset-distance: 100%;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .satellite-runner {
        animation: none;
      }
    }
  `,
})
export class OrbitSatelliteComponent {
  radius = input<number>(125);
  duration = input<number>(14);
  size = input<number>(44);
  reverse = input<boolean>(false);
  imageSrc = input<string>('/assets/satelite.png');
  squash = input<number>(0.52);
  tilt = input<number>(-22);
  link = input<string>('');
  label = input<string>('satell: contato');

  rx = computed(() => this.radius());
  ry = computed(() => this.radius() * this.squash());

  // Elipse centrada na origem do runner (top:50% / left:50% do plano),
  // com os mesmos rx/ry do anel pontilhado -> caminho coincide com a linha.
  ellipsePath = computed(
    () => `ellipse(${this.rx()}px ${this.ry()}px at center)`,
  );
}
