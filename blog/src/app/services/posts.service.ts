import { Injectable, signal } from '@angular/core';
import { Post } from '../models/database.models';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private posts = signal<Post[]>(this.loadPosts());

  getPosts() {
    return this.posts;
  }

  getPostsByUser(userId: number): Post[] {
    return this.posts().filter(post => post.id_user === userId);
  }

  getPostById(id: number): Post | undefined {
    return this.posts().find(post => post.id === id);
  }

  getPostBySlug(slug: string): Post | undefined {
    return this.posts().find(post => post.slug === slug);
  }

  createPost(post: Omit<Post, 'id' | 'createdAt' | 'updatedAt'>): Post {
    const newPost: Post = {
      ...post,
      id: Date.now(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updatedPosts = [...this.posts(), newPost];
    this.posts.set(updatedPosts);
    this.savePosts(updatedPosts);

    return newPost;
  }

  updatePost(id: number, updates: Partial<Omit<Post, 'id' | 'createdAt'>>): Post | null {
    const currentPosts = this.posts();
    const index = currentPosts.findIndex(post => post.id === id);

    if (index === -1) return null;

    const updatedPost = {
      ...currentPosts[index],
      ...updates,
      date_update: new Date(),
      updatedAt: new Date(),
    };

    const updatedPosts = [...currentPosts];
    updatedPosts[index] = updatedPost;

    this.posts.set(updatedPosts);
    this.savePosts(updatedPosts);

    return updatedPost;
  }

  deletePost(id: number): boolean {
    const currentPosts = this.posts();
    const filteredPosts = currentPosts.filter(post => post.id !== id);

    if (filteredPosts.length === currentPosts.length) return false;

    this.posts.set(filteredPosts);
    this.savePosts(filteredPosts);

    return true;
  }

  private loadPosts(): Post[] {
    const stored = localStorage.getItem('posts');
    if (stored) {
      try {
        const posts = JSON.parse(stored);
        return posts.map((post: any) => ({
          ...post,
          date_update: post.date_update ? new Date(post.date_update) : new Date(),
          createdAt: post.createdAt ? new Date(post.createdAt) : new Date(),
          updatedAt: post.updatedAt ? new Date(post.updatedAt) : new Date(),
        }));
      } catch (error) {
        console.error('Error loading posts:', error);
      }
    }
    return [];
  }

  private savePosts(posts: Post[]): void {
    localStorage.setItem('posts', JSON.stringify(posts));
  }
}