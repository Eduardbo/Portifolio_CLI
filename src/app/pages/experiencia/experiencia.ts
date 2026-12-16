import { Component } from '@angular/core';
import { TerminalShellComponent } from '../../components/terminal-shell/terminal-shell';

@Component({
  selector: 'app-experiencia',
  standalone: true,
  imports: [TerminalShellComponent],
  template: `
    <app-terminal-shell terminalId="SECTOR_02" title="EXPERIENCE_TIMELINE" backLink="/hub">
      <ol class="timeline">
        <li>
          <span class="when">2023 — PRESENT</span>
          <div class="entry">
            <h2>LOREM ROLE &middot; IPSUM CORP</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
        </li>
        <li>
          <span class="when">2021 — 2023</span>
          <div class="entry">
            <h2>DOLOR ROLE &middot; SIT LABS</h2>
            <p>
              Ut enim ad minim veniam, quis nostrud exercitation ullamco
              laboris nisi ut aliquip ex ea commodo consequat.
            </p>
          </div>
        </li>
        <li>
          <span class="when">2019 — 2021</span>
          <div class="entry">
            <h2>AMET ROLE &middot; CONSECTETUR INC</h2>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse
              cillum dolore eu fugiat nulla pariatur.
            </p>
          </div>
        </li>
      </ol>
    </app-terminal-shell>
  `,
  styles: `
    .timeline {
      list-style: none;
      margin: 0;
      padding: 0 0 0 1rem;
      border-left: 1px dashed var(--phosphor-faint, rgba(57,255,20,0.18));
    }
    .timeline li {
      position: relative;
      margin-bottom: 1.6rem;
    }
    .timeline li::before {
      content: "";
      position: absolute;
      left: -1.35rem;
      top: 0.35rem;
      width: 7px;
      height: 7px;
      background: var(--amber, #ffbf00);
      box-shadow: 0 0 8px rgba(255, 191, 0, 0.6);
    }
    .when {
      font-size: 0.7rem;
      letter-spacing: 0.16em;
      color: var(--amber, #ffbf00);
    }
    .entry h2 {
      font-size: 1rem;
      letter-spacing: 0.12em;
      margin: 0.2rem 0 0.4rem;
    }
    .entry p { margin: 0; }
  `,
})
export class Experiencia {}
