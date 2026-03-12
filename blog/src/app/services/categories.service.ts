import { Injectable, signal } from '@angular/core';
import { Category } from '../models/database.models';

@Injectable({
  providedIn: 'root',
})
export class CategoriesService {
  private categories = signal<Category[]>(this.loadCategories());

  getCategories() {
    return this.categories;
  }

  getCategoriesByUser(userId: number): Category[] {
    return this.categories().filter(cat => cat.id_user === userId);
  }

  getCategoryById(id: number): Category | undefined {
    return this.categories().find(cat => cat.id === id);
  }

  createCategory(category: Omit<Category, 'id' | 'createdAt' | 'updatedAt'>): Category {
    const newCategory: Category = {
      ...category,
      id: Date.now(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updatedCategories = [...this.categories(), newCategory];
    this.categories.set(updatedCategories);
    this.saveCategories(updatedCategories);

    return newCategory;
  }

  updateCategory(id: number, updates: Partial<Omit<Category, 'id' | 'createdAt'>>): Category | null {
    const currentCategories = this.categories();
    const index = currentCategories.findIndex(cat => cat.id === id);

    if (index === -1) return null;

    const updatedCategory = {
      ...currentCategories[index],
      ...updates,
      updatedAt: new Date(),
    };

    const updatedCategories = [...currentCategories];
    updatedCategories[index] = updatedCategory;

    this.categories.set(updatedCategories);
    this.saveCategories(updatedCategories);

    return updatedCategory;
  }

  deleteCategory(id: number): boolean {
    const currentCategories = this.categories();
    const filteredCategories = currentCategories.filter(cat => cat.id !== id);

    if (filteredCategories.length === currentCategories.length) return false;

    this.categories.set(filteredCategories);
    this.saveCategories(filteredCategories);

    return true;
  }

  private loadCategories(): Category[] {
    const stored = localStorage.getItem('categories');
    if (stored) {
      try {
        const categories = JSON.parse(stored);
        return categories.map((cat: any) => ({
          ...cat,
          createdAt: cat.createdAt ? new Date(cat.createdAt) : new Date(),
          updatedAt: cat.updatedAt ? new Date(cat.updatedAt) : new Date(),
        }));
      } catch (error) {
        console.error('Error loading categories:', error);
      }
    }
    return [];
  }

  private saveCategories(categories: Category[]): void {
    localStorage.setItem('categories', JSON.stringify(categories));
  }
}