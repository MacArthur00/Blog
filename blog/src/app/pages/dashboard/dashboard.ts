import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Auth } from '../../services/auth';
import { CategoriesService } from '../../services/categories.service';
import { TagsService } from '../../services/tags.service';
import { PostsService } from '../../services/posts.service';
import { UsersService } from '../../services/users.service';
import { Category, Tag, Post, User } from '../../models/database.models';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private auth = inject(Auth);
  private categoriesService = inject(CategoriesService);
  private tagsService = inject(TagsService);
  private postsService = inject(PostsService);
  private usersService = inject(UsersService);

  currentUser = this.auth.user;
  activeTab = signal<'categories' | 'tags' | 'posts' | 'users'>('categories');

  // Data signals
  categories = this.categoriesService.getCategories();
  tags = this.tagsService.getTags();
  posts = this.postsService.getPosts();
  users = this.usersService.getUsers();

  // Filtered data for current user (except for users tab which shows all)
  get filteredCategories() {
    const user = this.currentUser();
    return user ? this.categories().filter((cat: Category) => cat.id_user === user.id) : [];
  }

  get filteredTags() {
    const user = this.currentUser();
    return user ? this.tags().filter((tag: Tag) => tag.id_user === user.id) : [];
  }

  get filteredPosts() {
    const user = this.currentUser();
    return user ? this.posts().filter((post: Post) => post.id_user === user.id) : [];
  }

  setActiveTab(tab: 'categories' | 'tags' | 'posts' | 'users') {
    this.activeTab.set(tab);
  }

  // CRUD operations
  deleteCategory(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette catégorie ?')) {
      this.categoriesService.deleteCategory(id);
    }
  }

  deleteTag(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce tag ?')) {
      this.tagsService.deleteTag(id);
    }
  }

  deletePost(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) {
      this.postsService.deletePost(id);
    }
  }

  deleteUser(id: number) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      this.usersService.deleteUser(id);
    }
  }

  // Placeholder methods for add/edit - will be implemented with forms
  addCategory() {
    // TODO: Open modal or navigate to form
    alert('Fonctionnalité à implémenter');
  }

  editCategory(category: Category) {
    // TODO: Open modal or navigate to form
    alert('Fonctionnalité à implémenter');
  }

  addTag() {
    alert('Fonctionnalité à implémenter');
  }

  editTag(tag: Tag) {
    alert('Fonctionnalité à implémenter');
  }

  addPost() {
    alert('Fonctionnalité à implémenter');
  }

  editPost(post: Post) {
    alert('Fonctionnalité à implémenter');
  }

  addUser() {
    alert('Fonctionnalité à implémenter');
  }

  editUser(user: User) {
    alert('Fonctionnalité à implémenter');
  }
}
