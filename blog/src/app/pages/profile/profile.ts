import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideMail, lucideSave, lucideArrowLeft } from '@ng-icons/lucide';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-profile',
  imports: [CommonModule, FormsModule, NgIconComponent],
  providers: [provideIcons({ lucideUser, lucideMail, lucideSave, lucideArrowLeft })],
  templateUrl: './profile.html',
  styleUrl: './profile.css',
})
export class Profile implements OnInit {
  private auth = inject(Auth);
  private router = inject(Router);

  user = this.auth.user;
  isLoading = signal(false);
  success = signal('');
  error = signal('');

  // Form fields
  firstName = signal('');
  lastName = signal('');
  email = signal('');

  ngOnInit() {
    const currentUser = this.user();
    if (currentUser) {
      this.firstName.set(currentUser.firstName);
      this.lastName.set(currentUser.lastName);
      this.email.set(currentUser.email);
    }
  }

  async onSubmit() {
    if (!this.firstName() || !this.lastName() || !this.email()) {
      this.error.set('Veuillez remplir tous les champs');
      return;
    }

    this.isLoading.set(true);
    this.error.set('');
    this.success.set('');

    try {
      // Simulation de mise à jour du profil
      await this.delay(1000);

      // Ici on pourrait appeler une API pour mettre à jour le profil
      // Pour l'instant, on simule la mise à jour
      const updatedUser = {
        ...this.user()!,
        firstName: this.firstName(),
        lastName: this.lastName(),
        email: this.email(),
      };

      // Mettre à jour le localStorage
      localStorage.setItem('user', JSON.stringify(updatedUser));

      // Mettre à jour l'état dans le service auth
      this.auth['authState'].update(state => ({
        ...state,
        user: updatedUser,
      }));

      this.success.set('Profil mis à jour avec succès !');
    } catch (error) {
      this.error.set('Erreur lors de la mise à jour du profil');
    } finally {
      this.isLoading.set(false);
    }
  }

  goBack() {
    this.router.navigate(['/']);
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
