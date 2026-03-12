import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideEye, lucideEyeOff } from '@ng-icons/lucide';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [CommonModule, FormsModule, RouterLink, NgIconComponent],
  providers: [provideIcons({ lucideUser, lucideEye, lucideEyeOff })],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnInit {
  private auth = inject(Auth);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  email = signal('');
  password = signal('');
  error = signal('');
  success = signal('');
  isLoading = this.auth.isLoading;
  showPassword = signal(false);

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      if (params['message'] === 'inscription-success') {
        this.success.set('Inscription réussie ! Vous pouvez maintenant vous connecter.');
        this.error.set('');
      }
    });
  }

  togglePasswordVisibility() {
    this.showPassword.update(show => !show);
  }

  async onSubmit() {
    if (!this.email() || !this.password()) {
      this.error.set('Veuillez remplir tous les champs');
      return;
    }

    const result = await this.auth.login(this.email(), this.password());

    if (result.success) {
      this.router.navigate(['/']);
    } else {
      this.error.set(result.error || 'Erreur de connexion');
      this.success.set('');
    }
  }
}
