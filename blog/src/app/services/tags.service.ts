import { Injectable, signal } from '@angular/core';
import { Tag } from '../models/database.models';

@Injectable({
  providedIn: 'root',
})
export class TagsService {
  private tags = signal<Tag[]>(this.loadTags());

  getTags() {
    return this.tags;
  }

  getTagsByUser(userId: number): Tag[] {
    return this.tags().filter(tag => tag.id_user === userId);
  }

  getTagsByPost(postId: number): Tag[] {
    return this.tags().filter(tag => tag.id_post === postId);
  }

  getTagById(id: number): Tag | undefined {
    return this.tags().find(tag => tag.id === id);
  }

  createTag(tag: Omit<Tag, 'id' | 'createdAt' | 'updatedAt'>): Tag {
    const newTag: Tag = {
      ...tag,
      id: Date.now(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const updatedTags = [...this.tags(), newTag];
    this.tags.set(updatedTags);
    this.saveTags(updatedTags);

    return newTag;
  }

  updateTag(id: number, updates: Partial<Omit<Tag, 'id' | 'createdAt'>>): Tag | null {
    const currentTags = this.tags();
    const index = currentTags.findIndex(tag => tag.id === id);

    if (index === -1) return null;

    const updatedTag = {
      ...currentTags[index],
      ...updates,
      updatedAt: new Date(),
    };

    const updatedTags = [...currentTags];
    updatedTags[index] = updatedTag;

    this.tags.set(updatedTags);
    this.saveTags(updatedTags);

    return updatedTag;
  }

  deleteTag(id: number): boolean {
    const currentTags = this.tags();
    const filteredTags = currentTags.filter(tag => tag.id !== id);

    if (filteredTags.length === currentTags.length) return false;

    this.tags.set(filteredTags);
    this.saveTags(filteredTags);

    return true;
  }

  private loadTags(): Tag[] {
    const stored = localStorage.getItem('tags');
    if (stored) {
      try {
        const tags = JSON.parse(stored);
        return tags.map((tag: any) => ({
          ...tag,
          createdAt: tag.createdAt ? new Date(tag.createdAt) : new Date(),
          updatedAt: tag.updatedAt ? new Date(tag.updatedAt) : new Date(),
        }));
      } catch (error) {
        console.error('Error loading tags:', error);
      }
    }
    return [];
  }

  private saveTags(tags: Tag[]): void {
    localStorage.setItem('tags', JSON.stringify(tags));
  }
}