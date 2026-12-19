import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BootSequenceComponent } from './components/boot-sequence/boot-sequence';

@Component({
  imports: [RouterOutlet, BootSequenceComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('orbit-nav');

  /** Após o boot, o overlay sai do DOM e a rota fica visível. */
  protected readonly booted = signal(false);

  protected onBootDone(): void {
    this.booted.set(true);
  }
}
