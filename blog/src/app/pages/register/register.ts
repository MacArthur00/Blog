import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideMail, lucideEye, lucideEyeOff } from '@ng-icons/lucide';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [CommonModule, FormsModule, RouterLink, NgIconComponent],
  providers: [provideIcons({ lucideUser, lucideMail, lucideEye, lucideEyeOff })],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private auth = inject(Auth);
  private router = inject(Router);

  firstName = signal('');
  lastName = signal('');
  email = signal('');
  password = signal('');
  confirmPassword = signal('');
  error = signal('');
  isLoading = this.auth.isLoading;
  showPassword = signal(false);
  showConfirmPassword = signal(false);

  togglePasswordVisibility() {
    this.showPassword.update(show => !show);
  }

  toggleConfirmPasswordVisibility() {
    this.showConfirmPassword.update(show => !show);
  }

  async onSubmit() {
    if (!this.firstName() || !this.lastName() || !this.email() || !this.password()) {
      this.error.set('Veuillez remplir tous les champs');
      return;
    }

    if (this.password() !== this.confirmPassword()) {
      this.error.set('Les mots de passe ne correspondent pas');
      return;
    }

    if (this.password().length < 6) {
      this.error.set('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }

    const result = await this.auth.register({
      firstName: this.firstName(),
      lastName: this.lastName(),
      email: this.email(),
      password: this.password(),
    });

    if (result.success) {
      this.router.navigate(['/login'], {
        queryParams: { message: 'inscription-success' }
      });
    } else {
      this.error.set(result.error || 'Erreur lors de l\'inscription');
    }
  }
}
