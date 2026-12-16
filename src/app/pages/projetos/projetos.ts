import { Component, signal } from '@angular/core';
import { TerminalShellComponent } from '../../components/terminal-shell/terminal-shell';

interface Entry {
  code: string;
  name: string;
  meta: string;
  body: string[];
  link: string;
}

@Component({
  selector: 'app-projetos',
  standalone: true,
  imports: [TerminalShellComponent],
  // ↑/↓ movem a seleção; a tela do shell trata o Esc.
  host: {
    '(document:keydown.arrowup)': 'move(-1, $event)',
    '(document:keydown.arrowdown)': 'move(1, $event)',
  },
  template: `
    <app-terminal-shell terminalId="SECTOR_01" title="PROJECTS" backLink="/hub">
      <div class="cols">
        <!-- Índice navegável -->
        <nav class="index">
          <p class="idx-head">// INDEX &nbsp; [&#8593;/&#8595;] MOVE &nbsp; [ENTER] SELECT</p>
          <ul>
            @for (e of entries; track e.code; let i = $index) {
              <li
                [class.active]="i === selected()"
                (click)="select(i)"
                (keydown.enter)="select(i)"
                tabindex="0"
              >
                {{ e.code }} &middot; {{ e.name }}
              </li>
            }
          </ul>
        </nav>

        <!-- Detalhe da entrada selecionada -->
        <section class="detail">
          <h2>{{ current().name }}</h2>
          <p class="meta">{{ current().meta }}</p>
          @for (p of current().body; track p) {
            <p>{{ p }}</p>
          }
          <p class="link">&gt; ACCESS: {{ current().link }}</p>
        </section>
      </div>
    </app-terminal-shell>
  `,
  styles: `
    .cols {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 2rem;
    }
    .idx-head {
      color: var(--amber, #ffbf00);
      font-size: 0.68rem;
      letter-spacing: 0.14em;
      margin-bottom: 0.6rem;
    }
    .index ul { list-style: none; margin: 0; padding: 0; }
    .index li {
      padding: 0.3rem 0.4rem;
      opacity: 0.7;
      cursor: pointer;
      letter-spacing: 0.08em;
      border-left: 2px solid transparent;
      transition: opacity 0.12s ease, border-color 0.12s ease;
    }
    .index li:hover { opacity: 0.95; }
    .index li:focus-visible { outline: none; }
    .index li.active {
      opacity: 1;
      color: var(--amber, #ffbf00);
      border-left-color: var(--amber, #ffbf00);
      background: rgba(255, 191, 0, 0.06);
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.5);
    }
    .index li.active::before { content: "> "; }
    .detail h2 {
      font-size: 1.1rem;
      letter-spacing: 0.16em;
      margin: 0 0 0.3rem;
    }
    .meta {
      font-size: 0.72rem;
      letter-spacing: 0.1em;
      opacity: 0.75;
      margin-bottom: 1rem;
    }
    .detail p { margin: 0 0 0.9rem; }
    .link { color: var(--amber, #ffbf00); }

    @media (max-width: 720px) {
      .cols { grid-template-columns: 1fr; }
    }
  `,
})
export class Projetos {
  readonly entries: Entry[] = [
    {
      code: '01',
      name: 'LOREM_ENGINE',
      meta: 'STACK: ANGULAR · TYPESCRIPT · RXJS  |  STATUS: ACTIVE',
      body: [
        'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
        'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      ],
      link: 'https://exemplo.dev/lorem',
    },
    {
      code: '02',
      name: 'IPSUM_RELAY',
      meta: 'STACK: NODE · POSTGRES  |  STATUS: STABLE',
      body: [
        'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
        'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      ],
      link: 'https://exemplo.dev/ipsum',
    },
    {
      code: '03',
      name: 'DOLOR_ARRAY',
      meta: 'STACK: GO · REDIS  |  STATUS: ARCHIVED',
      body: [
        'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
      ],
      link: 'https://exemplo.dev/dolor',
    },
    {
      code: '04',
      name: 'SIT_PROTOCOL',
      meta: 'STACK: RUST · WASM  |  STATUS: EXPERIMENTAL',
      body: [
        'At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum.',
      ],
      link: 'https://exemplo.dev/sit',
    },
  ];

  readonly selected = signal(0);

  current(): Entry {
    return this.entries[this.selected()];
  }

  select(i: number): void {
    this.selected.set(i);
  }

  move(delta: number, ev: Event): void {
    ev.preventDefault();
    const n = this.entries.length;
    this.selected.update((i) => (i + delta + n) % n);
  }
}
