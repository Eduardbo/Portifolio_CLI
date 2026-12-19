import { Component, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface GeoIp {
  ip: string;
  region: string;
  region_code: string;
  country: string;
  latitude: number;
  longitude: number;
  linkStable: string;
}

interface Forecast {
  current: { temperature_2m: number };
}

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
        <span class="brand">PORTFÓLIO&#8203;//EDUARDO B.</span>
        <span class="sep">::</span>
        <span class="mode">ORBITAL_MAP</span>
        <span class="live blink">&#9679;</span>
        <span class="live"> LIVE</span>
      </header>

      <!-- Coluna de diagnóstico (esquerda) -->
      <aside class="diag">
        <p class="diag-h">// SYS_DIAG</p>
        <p>Region: {{ regionUser() }}</p>
        <p>Region Code: {{ regionCodeUser() }}</p>
        <p>Country: {{ countryUser() }}</p>
        <p class="live">IP &nbsp;&nbsp;&nbsp;&nbsp;{{ ipLocalizacaoUser() }}</p>
        <p>TEMP &nbsp;&nbsp;{{ tempUser() !== null ? tempUser() : '...'}}&deg;C</p>
        <p>LAT &nbsp;&nbsp;&nbsp;{{ latUser() !== null ? latUser() : '...' }}</p>
        <p>LON &nbsp;&nbsp;&nbsp;{{ lonUser() !== null ? lonUser() : '...' }}</p>
        <p class="ok">{{ linkStable() }}</p>
      </aside>

      <!-- Coluna de coordenadas (direita) -->
      <aside class="coords">
        <p class="diag-h">// TRACKING</p>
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
      top: 18%;
      transform: translateY(-50%);
      font-size: 0.72rem;
      letter-spacing: 0.08em;
      line-height: 1.5;
    }
    .diag { left: 30px; }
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
      left: 3%;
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
export class OrbitHudComponent {
  private readonly http = inject(HttpClient);

  readonly ipLocalizacaoUser = signal('--.--.--.--');
  readonly regionUser = signal<string>('...');
  readonly regionCodeUser = signal<string>('...');
  readonly countryUser = signal<string>('...');
  readonly latUser = signal<number | null>(null);
  readonly lonUser = signal<number | null>(null);
  readonly tempUser = signal<number | null>(null);
  readonly linkStable = signal<string>('Unstable');

  constructor() {
    this.http.get<GeoIp>(`https://ipwho.is/?_=${Date.now()}`).subscribe({
      next: (geo) => {
        this.ipLocalizacaoUser.set(geo.ip);
        this.regionCodeUser.set(geo.region_code);
        this.regionUser.set(geo.region);
        this.countryUser.set(geo.country);
        this.latUser.set(geo.latitude);
        this.lonUser.set(geo.longitude);
        this.loadTemperature(geo.latitude, geo.longitude);
        this.linkStable.set('Link Stable');
      },
      error: () => {
        this.ipLocalizacaoUser.set('OFFLINE');
        this.regionCodeUser.set('...');
        this.regionUser.set('...');
        this.countryUser.set('...');
        this.linkStable.set('Unstable');
      }
    });
  }

  private loadTemperature(lat: number, lon: number): void {
    const url =
      `https://api.open-meteo.com/v1/forecast` +
      `?latitude=${lat}&longitude=${lon}&current=temperature_2m`;
    this.http.get<Forecast>(url).subscribe({
      next: (f) => this.tempUser.set(f.current.temperature_2m),
      error: () => {},
    });
  }
}