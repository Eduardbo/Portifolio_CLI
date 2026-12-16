import { Component } from '@angular/core';
import { TerminalShellComponent } from '../../components/terminal-shell/terminal-shell';

@Component({
  selector: 'app-contato',
  standalone: true,
  imports: [TerminalShellComponent],
  template: `
    <app-terminal-shell terminalId="SECTOR_03" title="CONTACT" backLink="/hub">
      <p class="intro">
        &gt; Lorem ipsum dolor sit amet. Estabelecendo canal de comunicação...
      </p>

      <dl class="channels">
        <div>
          <dt>EMAIL</dt>
          <dd>lorem&#64;exemplo.dev</dd>
        </div>
        <div>
          <dt>GITHUB</dt>
          <dd>github.com/lorem</dd>
        </div>
        <div>
          <dt>LINKEDIN</dt>
          <dd>linkedin.com/in/lorem</dd>
        </div>
        <div>
          <dt>LOCATION</dt>
          <dd>LAT -23.55 / LON -46.63</dd>
        </div>
      </dl>

      <p class="note">
        // NOTA: dados fictícios (lorem ipsum). Substituir pelos reais.
      </p>
    </app-terminal-shell>
  `,
  styles: `
    .intro {
      margin-bottom: 1.4rem;
      color: var(--amber, #ffbf00);
    }
    .channels {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 1.1rem 2rem;
      margin: 0 0 1.6rem;
    }
    .channels dt {
      font-size: 0.7rem;
      letter-spacing: 0.18em;
      opacity: 0.7;
    }
    .channels dd {
      margin: 0.1rem 0 0;
      font-size: 1rem;
      letter-spacing: 0.06em;
      color: var(--amber, #ffbf00);
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.4);
    }
    .note {
      font-size: 0.72rem;
      letter-spacing: 0.1em;
      opacity: 0.6;
    }
    @media (max-width: 720px) {
      .channels { grid-template-columns: 1fr; }
    }
  `,
})
export class Contato {}
