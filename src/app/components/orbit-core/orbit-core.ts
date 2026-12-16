import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-orbit-core',
  styles: `
    `,
  template: `
    @if (link()) {
      <a
        [routerLink]="link()"
        class="group w-54 h-54 flex flex-col items-center justify-center cursor-pointer"
        [attr.aria-label]="label()"
      >
        <img
          src="/assets/globo.png"
          alt="Core Station Globe"
          class="h-35 w-35 object-contain select-none crt-glow-amber"
        />
        <span
          class="opacity-0 group-hover:opacity-100 mt-1 font-mono text-xs font-bold tracking-widest text-amber-400">
          CORE_STATION: HOME
        </span>
      </a>
    } @else {
      <div class="group w-54 h-54 flex flex-col items-center justify-center">
        <img
          src="/assets/globo.png"
          alt="Core Station Globe"
          class="h-35 w-35 object-contain select-none crt-glow-amber"
        />
        <span
          class="opacity-0 group-hover:opacity-100 mt-1 font-mono text-xs font-bold tracking-widest text-amber-400">
          CORE_STATION: HOME
        </span>
      </div>
    }
  `,
})
export class OrbitCore {
  readonly label = input<string>('NAVE');
  readonly link = input<string>('');
}
