import { Component, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

/**
 * Moldura de terminal CRT no estilo Alien: Isolation (mantendo a paleta
 * verde-fósforo + âmbar do projeto).
 *
 * Diegético e físico: scanlines, curvatura/vinheta, bloom, flicker sutil,
 * cabeçalho e rodapé de sistema. O conteúdo da rota é projetado via
 * <ng-content>. Respeita prefers-reduced-motion.
 *
 * Inputs:
 *  - title: título da tela (ex.: 'PROJECTS').
 *  - backLink: rota para voltar (padrão '/').
 */
@Component({
  selector: 'app-terminal-shell',
  standalone: true,
  imports: [RouterLink],
  host: {
    '(document:keydown.escape)': 'goBack()',
  },
  template: `
    <div class="crt">
      <!-- Camadas físicas do tubo -->
      <div class="layer scanlines" aria-hidden="true"></div>
      <div class="layer vignette" aria-hidden="true"></div>
      <div class="layer flicker" aria-hidden="true"></div>
      <div class="layer glow" aria-hidden="true"></div>

      <div class="screen">
        <!-- Cabeçalho de sistema -->
        <header class="sys-head">
          <span class="brand">APOLLO&#8203;//PERSONAL_TERMINAL</span>
          <span class="head-right">
            <span class="blink">&#9608;</span>
          </span>
        </header>
        <div class="rule"></div>

        <!-- Título da tela -->
        <div class="title-bar">
          <span class="caret">&gt;</span>
          <h1 class="title">{{ title() }}</h1>
          <span class="status">[ ONLINE ]</span>
        </div>

        <!-- Conteúdo projetado da rota -->
        <main class="body">
          <ng-content />
        </main>

        <!-- Rodapé de sistema -->
        <div class="rule"></div>
        <footer class="sys-foot">
          <a [routerLink]="backLink()" class="key">[ESC] RETURN TO ORBIT</a>
          <span class="foot-meta">MEM OK &middot; LINK STABLE &middot; 00:00:00</span>
        </footer>
      </div>
    </div>
  `,
  styles: `
    :host {
      --phosphor: #39ff14;
      --phosphor-dim: rgba(57, 255, 20, 0.55);
      --phosphor-faint: rgba(57, 255, 20, 0.18);
      --amber: #ffbf00;
      --bg: #050c06;
      --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;

      display: block;
      min-height: 100vh;
      background: var(--bg);
    }

    .crt {
      position: relative;
      min-height: 100vh;
      overflow: hidden;
      background:
        radial-gradient(ellipse at center, #0a150b 0%, #050c06 70%, #020502 100%);
    }

    .layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 2;
    }

    /* Scanlines horizontais */
    .scanlines {
      background: repeating-linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0) 0px,
        rgba(0, 0, 0, 0) 2px,
        rgba(0, 0, 0, 0.28) 3px,
        rgba(0, 0, 0, 0.28) 4px
      );
      mix-blend-mode: multiply;
      animation: scan-roll 8s linear infinite;
    }

    /* Vinheta + leve curvatura visual nas bordas */
    .vignette {
      background:
        radial-gradient(
          ellipse at center,
          transparent 55%,
          rgba(0, 0, 0, 0.55) 100%
        );
      box-shadow:
        inset 0 0 120px rgba(0, 0, 0, 0.8),
        inset 0 0 40px rgba(57, 255, 20, 0.05);
    }

    /* Flicker do brilho do fósforo */
    .flicker {
      background: rgba(57, 255, 20, 0.02);
      animation: flicker 0.15s steps(2) infinite;
    }

    /* Bloom geral esverdeado */
    .glow {
      background: radial-gradient(
        ellipse at center,
        rgba(57, 255, 20, 0.06) 0%,
        transparent 60%
      );
      z-index: 1;
    }

    .screen {
      position: relative;
      z-index: 3;
      max-width: 1100px;
      margin: 0 auto;
      padding: 2.5rem 2rem;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      font-family: var(--mono);
      color: var(--phosphor);
      text-shadow: 0 0 6px rgba(57, 255, 20, 0.5);
    }

    .sys-head {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-size: 0.75rem;
      letter-spacing: 0.2em;
    }

    .brand { color: var(--phosphor); }

    .head-right {
      display: inline-flex;
      gap: 0.5rem;
      align-items: center;
      color: var(--amber);
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.5);
    }

    .rule {
      height: 1px;
      margin: 0.6rem 0;
      background: linear-gradient(
        to right,
        var(--phosphor-dim),
        transparent 85%
      );
    }

    .title-bar {
      display: flex;
      align-items: baseline;
      gap: 0.6rem;
      margin: 0.4rem 0 1.2rem;
    }

    .caret { color: var(--amber); }

    .title {
      font-size: 1.5rem;
      font-weight: 700;
      letter-spacing: 0.22em;
      text-transform: uppercase;
      margin: 0;
    }

    .status {
      margin-left: auto;
      font-size: 0.7rem;
      letter-spacing: 0.18em;
      color: var(--amber);
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.5);
    }

    .body {
      flex: 1;
      font-size: 0.9rem;
      line-height: 1.7;
    }

    .sys-foot {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.7rem;
      letter-spacing: 0.16em;
    }

    .key {
      color: var(--amber);
      text-decoration: none;
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.5);
      transition: opacity 0.15s ease;
    }

    .key:hover,
    .key:focus-visible {
      outline: none;
      opacity: 0.7;
    }

    .foot-meta { color: var(--phosphor-faint); }

    .blink { animation: blink 1s steps(2) infinite; }

    @keyframes blink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }

    @keyframes scan-roll {
      from { background-position-y: 0; }
      to { background-position-y: 100px; }
    }

    @keyframes flicker {
      0% { opacity: 0.8; }
      100% { opacity: 1; }
    }

    @media (prefers-reduced-motion: reduce) {
      .scanlines, .flicker, .blink { animation: none; }
    }
  `,
})
export class TerminalShellComponent {
  private readonly router = inject(Router);

  terminalId = input<string>('');
  title = input<string>('TERMINAL');
  backLink = input<string>('/');

  goBack(): void {
    this.router.navigateByUrl(this.backLink());
  }
}
