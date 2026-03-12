import { Component, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideLogOut, lucideLayoutDashboard, lucideChevronDown } from '@ng-icons/lucide';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink, NgIconComponent],
  providers: [provideIcons({ lucideUser, lucideLogOut, lucideLayoutDashboard, lucideChevronDown })],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  private auth = inject(Auth);
  private router = inject(Router);

  user = this.auth.user;
  isAuthenticated = this.auth.isAuthenticated;

  userInitials = computed(() => {
    const user = this.user();
    if (user) {
      return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
    }
    return '';
  });

  logout() {
    this.auth.logout();
  }
}
