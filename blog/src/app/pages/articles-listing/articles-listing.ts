import { Component, computed, inject, signal } from '@angular/core';
import { ArticleCardPreview } from '../../components/article-card-preview/article-card-preview';
import { Pagination } from '../../components/pagination/pagination';
import { ArticlesService } from '../../services/articles.service';

@Component({
  selector: 'app-articles-listing',
  imports: [ArticleCardPreview, Pagination],
  templateUrl: './articles-listing.html',
  styleUrl: './articles-listing.css',
})

export class ArticlesListing {
  private articlesService = inject(ArticlesService);

  currentPage = signal(1);
  pageSize = 6;

  totalArticles = this.articlesService.getTotalArticles();
  totalPages = computed(() => Math.ceil(this.totalArticles / this.pageSize));

  currentArticles = computed(() =>
    this.articlesService.getArticlesPage(this.currentPage(), this.pageSize)
  );

  onPageChange(page: number) {
    this.currentPage.set(page);
  }
}
