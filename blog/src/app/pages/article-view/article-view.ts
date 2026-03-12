import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ArticlesService } from '../../services/articles.service';
import { signal } from '@angular/core';

@Component({
  selector: 'app-article-view',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './article-view.html',
  styleUrl: './article-view.css',
})
export class ArticleView {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private articlesService = inject(ArticlesService);

  private articleSlug = signal<string | null>(null);
  article = computed(() => {
    const slug = this.articleSlug();
    if (!slug) return undefined;
    return this.articlesService.getArticleBySlug(slug);
  });

  constructor() {
    this.route.params.subscribe(params => {
      this.articleSlug.set(params['slug']);
    });
  }

  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }).format(new Date(date));
  }

  goBack() {
    this.router.navigate(['/articles']);
  }
}
