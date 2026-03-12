import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';

export interface User {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

@Injectable({
  providedIn: 'root',
})

export class Auth {
  private authState = signal<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  });

  // Computed signals pour l'état
  user = computed(() => this.authState().user);
  isAuthenticated = computed(() => this.authState().isAuthenticated);
  isLoading = computed(() => this.authState().isLoading);

  constructor(private router: Router) {
    this.checkAuthState();
  }

  private checkAuthState() {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');

    if (storedUser && storedToken) {
      try {
        const user = JSON.parse(storedUser);
        this.authState.update(state => ({
          ...state,
          user,
          isAuthenticated: true,
        }));
      } catch (error) {
        this.logout();
      }
    }
  }

  async login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
    this.authState.update(state => ({ ...state, isLoading: true }));

    try {
      // Simulation d'un appel API
      await this.delay(1000);

      // Vérification basique (en production, ce serait fait côté serveur)
      const users = this.getStoredUsers();
      const user = users.find(u => u.email === email);

      if (!user) {
        this.authState.update(state => ({ ...state, isLoading: false }));
        return { success: false, error: 'Email ou mot de passe incorrect' };
      }

      // Simulation de vérification du mot de passe
      const storedPassword = localStorage.getItem(`password_${user.id}`);
      if (storedPassword !== password) {
        this.authState.update(state => ({ ...state, isLoading: false }));
        return { success: false, error: 'Email ou mot de passe incorrect' };
      }

      // Connexion réussie
      const token = this.generateToken();
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);

      this.authState.update(state => ({
        ...state,
        user,
        isAuthenticated: true,
        isLoading: false,
      }));

      return { success: true };
    } catch (error) {
      this.authState.update(state => ({ ...state, isLoading: false }));
      return { success: false, error: 'Erreur lors de la connexion' };
    }
  }

  async register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
  }): Promise<{ success: boolean; error?: string }> {
    this.authState.update(state => ({ ...state, isLoading: true }));

    try {
      await this.delay(1000);

      const users = this.getStoredUsers();

      // Vérifier si l'email existe déjà
      if (users.some(u => u.email === userData.email)) {
        this.authState.update(state => ({ ...state, isLoading: false }));
        return { success: false, error: 'Cet email est déjà utilisé' };
      }

      // Créer le nouvel utilisateur
      const newUser: User = {
        id: Date.now(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        createdAt: new Date(),
      };

      // Sauvegarder l'utilisateur et son mot de passe
      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      localStorage.setItem(`password_${newUser.id}`, userData.password);

      this.authState.update(state => ({ ...state, isLoading: false }));

      return { success: true };
    } catch (error) {
      this.authState.update(state => ({ ...state, isLoading: false }));
      return { success: false, error: 'Erreur lors de l\'inscription' };
    }
  }

  async forgotPassword(email: string): Promise<{ success: boolean; error?: string }> {
    this.authState.update(state => ({ ...state, isLoading: true }));

    try {
      await this.delay(1000);

      const users = this.getStoredUsers();
      const user = users.find(u => u.email === email);

      if (!user) {
        this.authState.update(state => ({ ...state, isLoading: false }));
        return { success: false, error: 'Aucun compte trouvé avec cet email' };
      }

      // Simulation d'envoi d'email de réinitialisation
      console.log(`Email de réinitialisation envoyé à ${email}`);

      this.authState.update(state => ({ ...state, isLoading: false }));

      return { success: true };
    } catch (error) {
      this.authState.update(state => ({ ...state, isLoading: false }));
      return { success: false, error: 'Erreur lors de la demande de réinitialisation' };
    }
  }

  logout() {
    localStorage.removeItem('user');
    localStorage.removeItem('token');

    this.authState.update(state => ({
      ...state,
      user: null,
      isAuthenticated: false,
    }));

    this.router.navigate(['/']);
  }

  private getStoredUsers(): User[] {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
  }

  private generateToken(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  private delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}
