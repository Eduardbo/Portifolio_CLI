import { Component } from '@angular/core';

/**
 * Moldura HUD estilo terminal Alien: Isolation para a tela da órbita.
 * Elementos de borda diegéticos (cabeçalho, coluna de diagnóstico, rodapé,
 * cantoneiras de mira) + scanlines/vinheta leves, para a órbita não ficar
 * "nua". Puramente visual: pointer-events none, não bloqueia os nós.
 */
@Component({
  selector: 'app-orbit-hud',
  standalone: true,
  template: `
    <div class="hud" aria-hidden="true">
      <!-- Camadas físicas do tubo -->
      <div class="scanlines"></div>
      <div class="vignette"></div>

      <!-- Cantoneiras de mira -->
      <span class="corner tl">&#x250C;</span>
      <span class="corner tr">&#x2510;</span>
      <span class="corner bl">&#x2514;</span>
      <span class="corner br">&#x2518;</span>

      <!-- Cabeçalho -->
      <header class="hud-head">
        <span class="brand">APOLLO&#8203;//NAV_ARRAY</span>
        <span class="sep">::</span>
        <span class="mode">ORBITAL_MAP</span>
        <span class="live">&#9679; LIVE</span>
      </header>

      <!-- Coluna de diagnóstico (esquerda) -->
      <aside class="diag">
        <p class="diag-h">// SYS_DIAG</p>
        <p>PWR &nbsp;&nbsp;&nbsp;[||||||||&middot;&middot;] 84%</p>
        <p>O2 &nbsp;&nbsp;&nbsp;&nbsp;[|||||||||&middot;] 92%</p>
        <p>TEMP &nbsp;&nbsp;19.4&deg;C</p>
        <p>NODES &nbsp;03 / 03</p>
        <p class="ok">LINK STABLE</p>
      </aside>

      <!-- Coluna de coordenadas (direita) -->
      <aside class="coords">
        <p class="diag-h">// TRACKING</p>
        <p>LAT -23.55</p>
        <p>LON -46.63</p>
        <p>AZ &nbsp;138.2</p>
        <p>SCAN &nbsp;ACTIVE</p>
      </aside>

      <!-- Rodapé -->
      <footer class="hud-foot">
        <span>&gt; SELECT A SECTOR OR ACCESS CORE_STATION</span>
        <span class="foot-r">REV 2.1 &middot; <span class="blink">&#9608;</span></span>
      </footer>
    </div>
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      z-index: 5;
      pointer-events: none;

      --phosphor: #39ff14;
      --phosphor-dim: rgba(57, 255, 20, 0.55);
      --phosphor-faint: rgba(57, 255, 20, 0.25);
      --amber: #ffbf00;
      --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    }

    .hud {
      position: absolute;
      inset: 0;
      z-index: 5;
      pointer-events: none;
      font-family: var(--mono);
      color: var(--phosphor);
      text-shadow: 0 0 6px rgba(57, 255, 20, 0.45);
    }

    .scanlines {
      position: absolute;
      inset: 0;
      background: repeating-linear-gradient(
        to bottom,
        rgba(0, 0, 0, 0) 0px,
        rgba(0, 0, 0, 0) 2px,
        rgba(0, 0, 0, 0.22) 3px,
        rgba(0, 0, 0, 0.22) 4px
      );
      mix-blend-mode: multiply;
      animation: scan-roll 8s linear infinite;
    }

    .vignette {
      position: absolute;
      inset: 0;
      box-shadow:
        inset 0 0 160px rgba(0, 0, 0, 0.75),
        inset 0 0 50px rgba(57, 255, 20, 0.04);
    }

    .corner {
      position: absolute;
      font-size: 1.6rem;
      line-height: 1;
      color: var(--phosphor-dim);
      text-shadow: 0 0 8px rgba(57, 255, 20, 0.6);
    }
    .corner.tl { top: 14px; left: 16px; }
    .corner.tr { top: 14px; right: 16px; }
    .corner.bl { bottom: 14px; left: 16px; }
    .corner.br { bottom: 14px; right: 16px; }

    .hud-head {
      position: absolute;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      display: inline-flex;
      align-items: baseline;
      gap: 0.6rem;
      font-size: 0.78rem;
      letter-spacing: 0.22em;
      white-space: nowrap;
    }
    .sep, .mode { color: var(--phosphor-faint); }
    .live {
      color: var(--amber);
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.6);
      letter-spacing: 0.12em;
    }

    .diag, .coords {
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      line-height: 1.9;
    }
    .diag { left: 28px; }
    .coords { right: 28px; text-align: right; }

    .diag-h {
      color: var(--amber);
      letter-spacing: 0.18em;
      margin-bottom: 0.4rem;
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.5);
    }
    .diag p, .coords p { margin: 0; }
    .ok { color: var(--amber); }

    .hud-foot {
      position: absolute;
      bottom: 22px;
      left: 50%;
      transform: translateX(-50%);
      width: min(90vw, 900px);
      display: flex;
      justify-content: space-between;
      font-size: 0.72rem;
      letter-spacing: 0.1em;
    }
    .foot-r { color: var(--phosphor-faint); }

    .blink { animation: blink 1s steps(2) infinite; }

    @keyframes blink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    @keyframes scan-roll {
      from { background-position-y: 0; }
      to { background-position-y: 100px; }
    }

    /* Esconde as colunas laterais em telas estreitas para não cobrir a órbita */
    @media (max-width: 760px) {
      .diag, .coords { display: none; }
    }

    @media (prefers-reduced-motion: reduce) {
      .scanlines, .blink { animation: none; }
    }
  `,
})
export class OrbitHudComponent {}
