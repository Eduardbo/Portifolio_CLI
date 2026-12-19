import {
  Component,
  OnInit,
  computed,
  inject,
  output, //NOva API de saída do Angula, usada para eventos done.
  signal,
} from '@angular/core';
import { Router } from '@angular/router';
import { DOCUMENT } from '@angular/common';

interface BootLine {
  text: string;
  /** Rótulo de status exibido à direita (OK / amber). Opcional. */
  status?: 'OK' | 'DONE' | 'LINK';
}

/**
 * Sequência de boot do terminal CRT (estilo Alien: Isolation / POST de BIOS).
 *
 * Simula o "power-on" de um monitor de fósforo verde: flash de ligar o tubo,
 * linhas de inicialização surgindo uma a uma, barra de progresso e, ao final,
 * um fade para revelar a órbita. Roda apenas uma vez por sessão (sessionStorage)
 * e respeita prefers-reduced-motion.
 *
 * Emite (done) quando a animação termina — o App então remove o overlay.
 */
@Component({
  selector: 'app-boot-sequence',
  standalone: true,
  template: `
    @if (visible()) {
      <div
        class="boot"
        [class.power-on]="!reducedMotion()"
        [class.closing]="closing()"
        role="status"
        aria-label="Inicializando terminal"
        (click)="onScreenClick()"
      >
        <!-- Camadas físicas do tubo -->
        <div class="layer scanlines" aria-hidden="true"></div>
        <div class="layer vignette" aria-hidden="true"></div>
        <div class="layer flicker" aria-hidden="true"></div>

        <!-- Linha de varredura que cruza a tela ao ligar -->
        <div class="sweep" aria-hidden="true"></div>

        <div class="console">
          <pre class="banner">{{ banner }}</pre>

          <div class="log">
            @for (line of printed(); track $index) {
              <div class="log-line">
                <span class="caret">&gt;</span>
                <span class="log-text">{{ line.text }}</span>
                @if (line.status) {
                  <span class="log-status" [class.link]="line.status === 'LINK'">
                    [ {{ line.status }} ]
                  </span>
                }
              </div>
            }
            @if (!finished()) {
              <span class="cursor">&#9608;</span>
            }
          </div>

          <!-- Barra de progresso do POST -->
          <div class="progress">
            <span class="progress-label">BOOT</span>
            <span class="progress-bar">
              <span class="progress-fill" [style.width.%]="progress()"></span>
            </span>
            <span class="progress-pct">{{ progress() }}%</span>
          </div>

          @if (finished()) {
            <div class="actions">
            <button type="button" class="enter" (click)="goToLogin()">
              [ LOGIN ]
            </button>
            <button type="button" class="enter" (click)="goToPortfolio()">
              [ PORTFÓLIO ]
            </button>
            </div>
          }
        </div>
      </div>
    }
  `,
  styles: `
    :host {
      /* O overlay interno (.boot) é position:fixed; o host não deve ocupar
         espaço no fluxo, senão empurra a página (a órbita) para baixo. */
      display: contents;

      --phosphor: #39ff14;
      --phosphor-dim: rgba(57, 255, 20, 0.6);
      --phosphor-faint: rgba(57, 255, 20, 0.18);
      --amber: #ffbf00;
      --bg: #050c06;
      --mono: ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;
    }

    .boot {
      position: fixed;
      inset: 0;
      z-index: 9999;
      overflow: hidden;
      background-color: #000;
      background-image:
        radial-gradient(ellipse at center, #0a150b 0%, #050c06 70%, #020502 100%);
      font-family: var(--mono);
      color: var(--phosphor);
      text-shadow: 0 0 6px rgba(57, 255, 20, 0.5);
      opacity: 1;
      transition: opacity 0.5s ease, filter 0.5s ease;
    }

    /* Power-on do tubo: expande de uma linha fina para a tela cheia. */
    .boot.power-on {
      animation: tube-on 0.55s ease-out forwards;
    }

    /* Fade ao concluir. Sem filter: evita que o fill-mode do power-on
       mantenha um filtro preso sobre a página revelada. */
    .boot.closing {
      opacity: 0;
      pointer-events: none;
    }

    .actions {
      display: flex;
      gap: 1rem;
      margin-top: 1.6rem;
    }

    .layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 2;
    }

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

    .vignette {
      box-shadow:
        inset 0 0 160px rgba(0, 0, 0, 0.8),
        inset 0 0 50px rgba(57, 255, 20, 0.05);
    }

    .flicker {
      background: rgba(57, 255, 20, 0.02);
      animation: flicker 0.15s steps(2) infinite;
    }

    /* Varredura horizontal que desce ao ligar o monitor. */
    .sweep {
      position: absolute;
      left: 0;
      right: 0;
      top: 0;
      height: 2px;
      z-index: 3;
      background: rgba(57, 255, 20, 0.85);
      box-shadow: 0 0 18px 4px rgba(57, 255, 20, 0.6);
      animation: sweep-down 0.7s ease-out 1 both;
    }

    .console {
      position: relative;
      z-index: 4;
      max-width: 760px;
      margin: 0 auto;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 2rem 1.5rem;
    }

    .banner {
      margin: 0 0 1.2rem;
      font-size: 0.7rem;
      line-height: 1.2;
      color: var(--amber);
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.5);
      white-space: pre;
      overflow-x: auto;
    }

    .log {
      font-size: 0.82rem;
      line-height: 1.8;
      min-height: 42vh;
    }

    .log-line {
      display: flex;
      align-items: baseline;
      gap: 0.5rem;
      animation: line-in 0.18s ease-out both;
    }

    .caret { color: var(--amber); }
    .log-text { flex: 0 1 auto; }

    .log-status {
      margin-left: auto;
      color: var(--phosphor);
      letter-spacing: 0.12em;
    }
    .log-status.link { color: var(--amber); }

    .cursor {
      display: inline-block;
      animation: blink 0.9s steps(2) infinite;
    }

    .progress {
      display: flex;
      align-items: center;
      gap: 0.8rem;
      margin-top: 1.4rem;
      font-size: 0.72rem;
      letter-spacing: 0.16em;
    }
    .progress-label { color: var(--amber); }

    .progress-bar {
      flex: 1;
      height: 10px;
      border: 1px solid var(--phosphor-dim);
      background: rgba(57, 255, 20, 0.04);
      position: relative;
      overflow: hidden;
    }
    .progress-fill {
      display: block;
      height: 100%;
      background: var(--phosphor);
      box-shadow: 0 0 10px rgba(57, 255, 20, 0.7);
      transition: width 0.18s linear;
    }
    .progress-pct {
      min-width: 3.2em;
      text-align: right;
      color: var(--phosphor-dim);
    }

    .enter {
      margin-top: 1.6rem;
      align-self: flex-start;
      background: transparent;
      border: 1px solid var(--amber);
      color: var(--amber);
      font-family: inherit;
      font-size: 0.8rem;
      letter-spacing: 0.14em;
      padding: 0.6rem 1rem;
      cursor: pointer;
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.5);
      animation: pulse 1.6s ease-in-out infinite;
    }
    .enter:hover,
    .enter:focus-visible {
      outline: none;
      background: rgba(255, 191, 0, 0.12);
    }

    @keyframes tube-on {
      0% { transform: scaleY(0.004); filter: brightness(3); }
      55% { transform: scaleY(0.02); filter: brightness(2.4); }
      100% { transform: scaleY(1); filter: brightness(1); }
    }
    @keyframes sweep-down {
      from { top: 0; opacity: 1; }
      to { top: 100%; opacity: 0; }
    }
    @keyframes line-in {
      from { opacity: 0; transform: translateX(-4px); }
      to { opacity: 1; transform: translateX(0); }
    }
    @keyframes blink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    @keyframes flicker {
      0% { opacity: 0.85; }
      100% { opacity: 1; }
    }
    @keyframes scan-roll {
      from { background-position-y: 0; }
      to { background-position-y: 100px; }
    }
    @keyframes pulse {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.55; }
    }

    @media (prefers-reduced-motion: reduce) {
      .boot.power-on { animation: none; }
      .sweep, .scanlines, .flicker, .cursor, .enter, .log-line {
        animation: none;
      }
    }
  `,
})
export class BootSequenceComponent implements OnInit {
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);

  /** Emitido quando a sequência termina (por timeout ou clique). */
  readonly done = output<void>();

  /** Chave de sessão: mostra o boot só uma vez por aba. */
  private static readonly SESSION_KEY = 'orbit-boot-shown';

  protected readonly visible = signal(true);
  protected readonly closing = signal(false);
  protected readonly reducedMotion = signal(false);

  /** Índice da última linha impressa (controla a "digitação"). */
  private readonly lineCount = signal(0);
  protected readonly printed = computed(() =>
    this.lines.slice(0, this.lineCount()),
  );
  protected readonly finished = computed(
    () => this.lineCount() >= this.lines.length,
  );
  protected readonly progress = computed(() =>
    Math.min(100, Math.round((this.lineCount() / this.lines.length) * 100)),
  );

  private timers: ReturnType<typeof setTimeout>[] = [];

  protected readonly banner = [
    '  ___  ____  ____  ___ _____   _  _   __ _   _',
    ' / _ \\|  _ \\| __ )|_ _|_   _| | \\| | / _` | | |',
    '| | | | |_) |  _ \\ | |  | |   | .` || (_| | |_|',
    ' \\___/|____/|____/|___| |_|   |_|\\_| \\__,_| (_)',
    '',
    'APOLLO//PERSONAL_TERMINAL  ·  REV 2.1',
  ].join('\n');

  private readonly lines: BootLine[] = [
    { text: 'POST ................ iniciando autoteste', status: 'OK' },
    { text: 'CPU  ................ núcleo orbital online', status: 'OK' },
    { text: 'MEM  ................ 640K base + estendida', status: 'OK' },
    { text: 'VID  ................ fósforo verde P1 calibrado', status: 'OK' },
    { text: 'montando sistema de arquivos /portfolio', status: 'DONE' },
    { text: 'carregando módulo de navegação orbital', status: 'DONE' },
    { text: 'rastreando satélites: SECTOR_01..03', status: 'DONE' },
    { text: 'estabelecendo uplink de telemetria', status: 'LINK' },
    { text: 'handshake concluído — bem-vindo, operador.' },
  ];

  ngOnInit(): void {

    this.reducedMotion.set(
      this.document.defaultView?.matchMedia?.(
        '(prefers-reduced-motion: reduce)',
      ).matches ?? false,
    );

    this.runSequence();
  }

  private runSequence(): void {
    // Com movimento reduzido, mostra tudo de imediato e encerra rápido.
    if (this.reducedMotion()) {
      this.lineCount.set(this.lines.length);
      this.timers.push(setTimeout(() => this.dismiss(), 700));
      return;
    }

    const startDelay = 650; // espera o power-on do tubo
    const perLine = 320; // intervalo entre linhas

    this.lines.forEach((_, i) => {
      this.timers.push(
        setTimeout(() => this.lineCount.set(i + 1), startDelay + i * perLine),
      );
    });
  }
  //Qualquer ponto da tela
  protected onScreenClick(): void {
    if (this.finished()) {
      this.dismiss();   //Fim da animação
    } else {
      //Ao clicar Pula pula parao fim da animação 
      this.clearTimers();
      this.lineCount.set(this.lines.length);
    }
  }

  /** Fecha o overlay com fade e sinaliza o App. */
  dismiss(): void {
    if (this.closing()) {
      return;
    }
    this.clearTimers();
    this.lineCount.set(this.lines.length);

    // [MODO TESTE] Não marcamos a sessão, para o boot repetir a cada F5.
    // Para reativar o "uma vez por sessão", descomente:
    //
    // try {
    //   this.document.defaultView?.sessionStorage?.setItem(
    //     BootSequenceComponent.SESSION_KEY,
    //     '1',
    //   );
    // } catch {
    //   // sessionStorage pode falhar (modo privado): ignora.
    // }

    this.closing.set(true);
    this.timers.push(
      setTimeout(() => {
        this.visible.set(false);
        this.done.emit();
      }, 550),
    );
  }

  protected goToLogin(): void {
    this.router.navigateByUrl('/login');
    this.dismiss();
  }

  /** Vai direto para a órbita, sem passar pelo login. */
  protected goToPortfolio(): void {
    this.dismiss();
  }

  private clearTimers(): void {
    this.timers.forEach((t) => clearTimeout(t));
    this.timers = [];
  }
}
