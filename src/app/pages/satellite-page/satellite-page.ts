import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-satellite-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page">
      <h1 class="font-mono text-cyan-300 text-2xl tracking-widest">CONTATO</h1>
      <p class="font-mono text-cyan-200/70 mt-2">Página de contato (satélite).</p>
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
export class SatellitePage {}
