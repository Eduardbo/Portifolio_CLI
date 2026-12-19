import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { TerminalShellComponent } from '../terminal-shell/terminal-shell';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [TerminalShellComponent, ReactiveFormsModule],
  template: `
    <app-terminal-shell terminalId="AUTH" title="LOGIN" backLink="/">
      <p class="intro">
        &gt; Identifique-se para acessar o sistema. [ESC] ÓRBITA
      </p>

      <form class="form" [formGroup]="form" (ngSubmit)="submit()">
        <label class="field">
          <span class="field-label">USUÁRIO</span>
          <input
            type="text"
            formControlName="usuario"
            autocomplete="username"
            spellcheck="false"
          />
        </label>

        <label class="field">
          <span class="field-label">SENHA</span>
          <input
            type="password"
            formControlName="senha"
            autocomplete="current-password"
          />
        </label>

        <label class="field">
          <span class="field-label">CÓDIGO MFA (6 DÍGITOS)</span>
          <input
            type="text"
            formControlName="mfa"
            inputmode="numeric"
            maxlength="6"
            autocomplete="one-time-code"
          />
        </label>

        @if (erro()) {
          <p class="erro">{{ erro() }}</p>
        }

        <div class="actions">
          <button type="submit" class="btn">[ ENTRAR ]</button>
          <button type="button" class="btn" (click)="goToPortfolio()">
            [ PORTFÓLIO ]
          </button>
        </div>
      </form>

      <p class="note">
        // NOTA: autenticação simulada. Conectar ao back-end com MFA.
      </p>
    </app-terminal-shell>
  `,
  styles: `
    .intro {
      color: var(--amber, #ffbf00);
      margin-bottom: 1.6rem;
      font-size: 0.8rem;
      letter-spacing: 0.1em;
    }

    .form {
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
      max-width: 420px;
    }

    .field {
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }

    .field-label {
      font-size: 0.7rem;
      letter-spacing: 0.18em;
      color: var(--amber, #ffbf00);
    }

    input {
      background: rgba(57, 255, 20, 0.04);
      border: 1px solid var(--phosphor-dim, rgba(57, 255, 20, 0.55));
      color: var(--phosphor, #39ff14);
      font-family: inherit;
      font-size: 1rem;
      letter-spacing: 0.12em;
      padding: 0.6rem 0.7rem;
      caret-color: var(--amber, #ffbf00);
    }

    input:focus {
      outline: none;
      border-color: var(--amber, #ffbf00);
      background: rgba(255, 191, 0, 0.06);
    }

    .erro {
      margin: 0;
      font-size: 0.75rem;
      letter-spacing: 0.1em;
      color: var(--amber, #ffbf00);
    }

    .actions {
      display: flex;
      gap: 1rem;
      margin-top: 0.4rem;
    }

    .btn {
      background: transparent;
      border: 1px solid var(--amber, #ffbf00);
      color: var(--amber, #ffbf00);
      font-family: inherit;
      font-size: 0.8rem;
      letter-spacing: 0.14em;
      padding: 0.6rem 1rem;
      cursor: pointer;
      text-shadow: 0 0 6px rgba(255, 191, 0, 0.5);
    }

    .btn:hover,
    .btn:focus-visible {
      outline: none;
      background: rgba(255, 191, 0, 0.12);
    }

    .note {
      margin-top: 1.6rem;
      font-size: 0.72rem;
      letter-spacing: 0.1em;
      opacity: 0.6;
    }
  `,
})
export class Login {
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly erro = signal('');

  protected readonly form = this.fb.nonNullable.group({
    usuario: ['', [Validators.required, Validators.maxLength(32)]],
    senha: ['', [Validators.required, Validators.minLength(8)]],
    mfa: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  });

  /** Envio do formulário. Placeholder até existir o back-end com MFA. */
  protected submit(): void {
    if (this.form.invalid) {
      this.erro.set('ERRO: preencha usuário, senha e um código MFA de 6 dígitos.');
      this.form.markAllAsTouched();
      return;
    }
    this.erro.set('');
    // TODO: enviar { usuario, senha, mfa } para a API de autenticação.
    this.router.navigateByUrl('/hub');
  }

  /** Leva à órbita, sem autenticação. */
  protected goToPortfolio(): void {
    this.router.navigateByUrl('/');
  }
}
