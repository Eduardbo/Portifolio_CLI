import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-core-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page">
      <h1 class="font-mono text-amber-400 text-2xl tracking-widest">CORE_STATION</h1>
      <p class="font-mono text-cyan-200/70 mt-2">Página do núcleo.</p>
      <a routerLink="/" class="font-mono text-cyan-300 underline mt-6 inline-block">&larr; voltar</a>
    </section>
  `,
  styles: `
    .page {
      min-height: 100vh;
      background: #080d08;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
  `,
})
export class CorePage {}
