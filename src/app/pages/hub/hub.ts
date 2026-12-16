import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TerminalShellComponent } from '../../components/terminal-shell/terminal-shell';

interface HubItem {
  code: string;
  label: string;
  route: string;
  meta: string;
}

@Component({
  selector: 'app-hub',
  standalone: true,
  imports: [TerminalShellComponent],
  // ↑/↓ movem a seleção; Enter entra na seção; o shell trata o Esc.
  host: {
    '(document:keydown.arrowup)': 'move(-1, $event)',
    '(document:keydown.arrowdown)': 'move(1, $event)',
    '(document:keydown.enter)': 'enter()',
  },
  template: `
    <app-terminal-shell terminalId="CORE_STATION" title="MAIN HUB" backLink="/">
      <p class="intro">
        &gt; Selecione um setor. [&#8593;/&#8595;] NAVEGAR &nbsp; [ENTER] ACESSAR &nbsp; [ESC] ÓRBITA
      </p>

      <ul class="menu">
        @for (item of items; track item.route; let i = $index) {
          <li
            [class.active]="i === selected()"
            (click)="go(item.route)"
            (mouseenter)="selected.set(i)"
            tabindex="0"
          >
            <span class="label">{{ item.label }}</span>
            <span class="meta">{{ item.meta }}</span>
          </li>
        }
      </ul>
    </app-terminal-shell>
  `,
  styles: `
    .intro {
      color: var(--amber, #ffbf00);
      margin-bottom: 1.6rem;
      font-size: 0.8rem;
      letter-spacing: 0.1em;
    }
    .menu { list-style: none; margin: 0; padding: 0; }
    .menu li {
      display: grid;
      grid-template-columns: 1fr auto;
      align-items: baseline;
      gap: 1rem;
      padding: 0.7rem 0.6rem;
      cursor: pointer;
      opacity: 0.72;
      border-left: 2px solid transparent;
      transition: opacity 0.12s ease, border-color 0.12s ease, background 0.12s ease;
    }
    .menu li:focus-visible { outline: none; }
    .menu li.active {
      opacity: 1;
      color: var(--amber, #ffbf00);
      border-left-color: var(--amber, #ffbf00);
      background: rgba(255, 191, 0, 0.06);
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.5);
    }
    .menu li.active .label::before { content: "> "; }
    .code {
      font-size: 0.8rem;
      letter-spacing: 0.1em;
      opacity: 0.8;
    }
    .label {
      font-size: 1.05rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
    }
    .meta {
      font-size: 0.7rem;
      letter-spacing: 0.12em;
      opacity: 0.7;
    }
  `,
})
export class Hub {
  private readonly router = inject(Router);

  readonly items: HubItem[] = [
    { code: 'SECTOR_01', label: 'Projetos', route: '/projetos', meta: 'DIST: 12u' },
    { code: 'SECTOR_02', label: 'Experience Timeline', route: '/experiencia', meta: 'PING: 22ms' },
    { code: 'SECTOR_03', label: 'Contato', route: '/contato', meta: 'PING: 35ms' },
  ];

  readonly selected = signal(0);

  move(delta: number, ev: Event): void {
    ev.preventDefault();
    const n = this.items.length;
    this.selected.update((i) => (i + delta + n) % n);
  }

  enter(): void {
    this.go(this.items[this.selected()].route);
  }

  go(route: string): void {
    this.router.navigateByUrl(route);
  }
}
