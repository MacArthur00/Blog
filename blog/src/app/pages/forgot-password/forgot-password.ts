import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-forgot-password',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css',
})
export class ForgotPassword {
  private auth = inject(Auth);
  private router = inject(Router);

  email = signal('');
  error = signal('');
  success = signal('');
  isLoading = this.auth.isLoading;

  async onSubmit() {
    if (!this.email()) {
      this.error.set('Veuillez saisir votre email');
      return;
    }

    const result = await this.auth.forgotPassword(this.email());

    if (result.success) {
      this.success.set('Un email de réinitialisation a été envoyé à votre adresse');
      this.error.set('');
    } else {
      this.error.set(result.error || 'Erreur lors de la demande');
      this.success.set('');
    }
  }
}
