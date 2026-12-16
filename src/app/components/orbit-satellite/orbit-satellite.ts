import { Component, computed, effect, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';

let satSeq = 0;

/**
 * Satélite orbital 2D puro. Oval horizontal via keyframes de posição (sem
 * rotação, sem 3D). Desenha o próprio anel e uma linha de conexão âmbar
 * seccionada até o core, ambos realçados no hover.
 */
@Component({
  selector: 'app-orbit-satellite',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  template: `
    <div class="orbit-plane">
      @if (showRing()) {
        <div
          class="orbit-ring"
          [style.width.px]="radius() * 2"
          [style.height.px]="radius() * 2 * flatten()"
        ></div>
      }

      <div
        class="link-wrap"
        [style.animation-name]="linkAnimName()"
        [style.animation-duration.s]="duration()"
        [style.animation-delay.s]="startDelay()"
        [style.animation-direction]="reverse() ? 'reverse' : 'normal'"
      >
        <span class="link-line"></span>
      </div>

      <div
        class="sat-runner"
        [style.animation-name]="animName()"
        [style.animation-duration.s]="duration()"
        [style.animation-delay.s]="startDelay()"
        [style.animation-direction]="reverse() ? 'reverse' : 'normal'"
      >
        <div class="sat-upright" [style.width.px]="size()" [style.height.px]="size()">
          @if (link()) {
            <a
              [routerLink]="link()"
              class="node-target"
              [attr.aria-label]="sectorLabel() + ' ' + label()"
            >
              <ng-container [ngTemplateOutlet]="nodeBody" />
            </a>
          } @else {
            <div class="node-target">
              <ng-container [ngTemplateOutlet]="nodeBody" />
            </div>
          }

          <div class="node-readout">
            <span class="node-name">{{ label() }}</span>
            @if (metaLabel()) {
              <span class="node-extra node-meta">{{ metaLabel() }}</span>
            }
          </div>
        </div>
      </div>
    </div>

    <ng-template #nodeBody>
      <span class="bracket tl">&#x250C;</span>
      <span class="bracket tr">&#x2510;</span>
      <span class="bracket bl">&#x2514;</span>
      <span class="bracket br">&#x2518;</span>
      <img
        [src]="imageSrc()"
        alt=""
        aria-hidden="true"
        class="node-sprite"
        [style.width.px]="size()"
        [style.height.px]="size()"
      />
    </ng-template>
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      pointer-events: none;

      --phosphor: #39ff14;
      --phosphor-dim: rgba(57, 255, 20, 0.45);
      --cyan: #67e8f9;
      --amber: #ffbf00;
      --mono: ui-monospace, SFMono-Regular, Menlo, monospace;
    }

    .orbit-plane {
      position: relative;
      width: 0;
      height: 0;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .orbit-ring {
      position: absolute;
      left: 50%;
      top: 50%;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      border: 1px solid var(--phosphor-dim);
      box-shadow:
        0 0 12px rgba(57, 255, 20, 0.08),
        inset 0 0 18px rgba(57, 255, 20, 0.05);
      transition: border-color 0.18s ease, box-shadow 0.18s ease;
    }

    .orbit-plane:has(.node-target:hover) .orbit-ring,
    .orbit-plane:has(.node-target:focus-visible) .orbit-ring {
      border-color: var(--amber);
      border-style: dashed;
      box-shadow:
        0 0 14px rgba(255, 191, 0, 0.3),
        inset 0 0 18px rgba(255, 191, 0, 0.08);
    }

    .link-wrap {
      position: absolute;
      left: 0;
      top: 0;
      width: 0;
      height: 0;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
      pointer-events: none;
    }

    .link-line {
      position: absolute;
      left: 0;
      top: 0;
      height: 0;
      border-top: 1px dashed var(--amber);
      transform-origin: left center;
      transform: translateY(-50%);
      opacity: 0;
      transition: opacity 0.18s ease;
      box-shadow: 0 0 8px rgba(255, 191, 0, 0.25);
    }

    .orbit-plane:has(.node-target:hover) .link-line,
    .orbit-plane:has(.node-target:focus-visible) .link-line {
      opacity: 0.9;
    }

    .sat-runner {
      position: absolute;
      left: 0;
      top: 0;
      width: 0;
      height: 0;
      animation-timing-function: linear;
      animation-iteration-count: infinite;
      will-change: transform;
    }

    .sat-upright {
      position: absolute;
      left: 0;
      top: 0;
      transform: translate(-50%, -50%);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .node-target {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      pointer-events: auto;
      cursor: pointer;
    }

    .node-target:focus-visible { outline: none; }

    .node-sprite {
      display: block;
      object-fit: contain;
      user-select: none;
      filter: drop-shadow(0 0 4px rgba(57, 255, 20, 0.55));
      transition: filter 0.15s ease;
    }

    .node-target:hover .node-sprite,
    .node-target:focus-visible .node-sprite {
      filter: drop-shadow(0 0 8px rgba(255, 191, 0, 0.9));
    }

    .bracket {
      position: absolute;
      font-family: var(--mono);
      font-size: 0.875rem;
      line-height: 1;
      color: var(--phosphor);
      opacity: 0.55;
      transform: scale(0.92);
      transition: opacity 0.12s ease, transform 0.12s ease, color 0.12s ease;
      text-shadow: 0 0 6px rgba(57, 255, 20, 0.7);
      pointer-events: none;
    }

    .bracket.tl { top: -6px; left: -6px; }
    .bracket.tr { top: -6px; right: -6px; }
    .bracket.bl { bottom: -6px; left: -6px; }
    .bracket.br { bottom: -6px; right: -6px; }

    .node-target:hover .bracket,
    .node-target:focus-visible .bracket {
      opacity: 1;
      transform: scale(1);
      color: var(--amber);
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.8);
    }

    .node-readout {
      position: absolute;
      left: calc(100% + 8px);
      top: 50%;
      transform: translateY(-50%);
      display: flex;
      flex-direction: column;
      gap: 1px;
      white-space: nowrap;
      pointer-events: none;
      font-family: var(--mono);
      text-shadow: 0 0 6px rgba(57, 255, 20, 0.35);
    }

    /* Extras (setor, meta) ficam ocultos; surgem no hover/foco */
    .node-extra {
      display: none;
    }

    .sat-upright:hover .node-extra,
    .sat-upright:focus-within .node-extra {
      display: block;
    }

    .node-sector {
      font-size: 0.625rem;
      font-weight: 700;
      letter-spacing: 0.18em;
      color: var(--phosphor);
    }

    .node-name {
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--cyan);
    }

    .node-meta {
      font-size: 0.5625rem;
      letter-spacing: 0.12em;
      color: var(--phosphor-dim);
    }

    @media (prefers-reduced-motion: reduce) {
      .sat-runner, .link-wrap { animation: none; }
    }
  `,
})
export class OrbitSatelliteComponent {
  private readonly uid = satSeq++;

  radius = input<number>(125);
  flatten = input<number>(0.62);
  duration = input<number>(14);
  reverse = input<boolean>(false);
  phase = input<number>(0);
  size = input<number>(44);
  imageSrc = input<string>('/assets/satelite.png');
  showRing = input<boolean>(true);
  link = input<string>('');
  sectorLabel = input<string>('SECTOR_01');
  label = input<string>('NODE');
  metaLabel = input<string>('');

  animName = computed(() => `sat-oval-${this.uid}`);
  linkAnimName = computed(() => `sat-link-${this.uid}`);

  startDelay = computed(() => {
    const p = ((this.phase() % 1) + 1) % 1;
    return -p * this.duration();
  });

  private keyframesCss = computed(() => {
    const rx = this.radius();
    const ry = this.radius() * this.flatten();
    const steps = 60;
    const pos: string[] = [];
    const link: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const pct = ((i / steps) * 100).toFixed(2);
      const t = (i / steps) * Math.PI * 2;
      const x = rx * Math.cos(t);
      const y = ry * Math.sin(t);
      pos.push(`${pct}%{transform:translate(${x.toFixed(2)}px,${y.toFixed(2)}px)}`);
      const len = Math.hypot(x, y).toFixed(2);
      const ang = ((Math.atan2(-y, -x) * 180) / Math.PI).toFixed(2);
      link.push(
        `${pct}%{transform:translate(${x.toFixed(2)}px,${y.toFixed(2)}px) rotate(${ang}deg);width:${len}px}`,
      );
    }
    return (
      `@keyframes ${this.animName()}{${pos.join('')}}` +
      `@keyframes ${this.linkAnimName()}{${link.join('')}}`
    );
  });

  private posStyleEl?: HTMLStyleElement;

  constructor() {
    effect(() => {
      const css = this.keyframesCss();
      if (typeof document === 'undefined') return;
      if (!this.posStyleEl) {
        this.posStyleEl = document.createElement('style');
        this.posStyleEl.dataset['orbitSat'] = String(this.uid);
        document.head.appendChild(this.posStyleEl);
      }
      this.posStyleEl.textContent = css;
    });
  }
}
