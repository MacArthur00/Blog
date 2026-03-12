import { Injectable, signal } from '@angular/core';
import { User } from '../models/database.models';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private users = signal<User[]>(this.loadUsers());

  getUsers() {
    return this.users;
  }

  getUserById(id: number): User | undefined {
    return this.users().find(user => user.id === id);
  }

  getUserByEmail(email: string): User | undefined {
    return this.users().find(user => user.email === email);
  }

  createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): User {
    const newUser: User = {
      ...user,
      id: Date.now(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updatedUsers = [...this.users(), newUser];
    this.users.set(updatedUsers);
    this.saveUsers(updatedUsers);

    return newUser;
  }

  updateUser(id: number, updates: Partial<Omit<User, 'id' | 'createdAt'>>): User | null {
    const currentUsers = this.users();
    const index = currentUsers.findIndex(user => user.id === id);

    if (index === -1) return null;

    const updatedUser = {
      ...currentUsers[index],
      ...updates,
      updatedAt: new Date(),
    };

    const updatedUsers = [...currentUsers];
    updatedUsers[index] = updatedUser;

    this.users.set(updatedUsers);
    this.saveUsers(updatedUsers);

    return updatedUser;
  }

  deleteUser(id: number): boolean {
    const currentUsers = this.users();
    const filteredUsers = currentUsers.filter(user => user.id !== id);

    if (filteredUsers.length === currentUsers.length) return false;

    this.users.set(filteredUsers);
    this.saveUsers(filteredUsers);

    // Also remove the password
    localStorage.removeItem(`password_${id}`);

    return true;
  }

  private loadUsers(): User[] {
    const stored = localStorage.getItem('users');
    if (stored) {
      try {
        const users = JSON.parse(stored);
        return users.map((user: any) => ({
          ...user,
          createdAt: user.createdAt ? new Date(user.createdAt) : new Date(),
          updatedAt: user.updatedAt ? new Date(user.updatedAt) : new Date(),
        }));
      } catch (error) {
        console.error('Error loading users:', error);
      }
    }
    return [];
  }

  private saveUsers(users: User[]): void {
    localStorage.setItem('users', JSON.stringify(users));
  }
}