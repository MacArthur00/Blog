import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIconComponent, provideIcons } from '@ng-icons/core';
import { lucideArrowRight } from '@ng-icons/lucide';
import { Article } from '../../services/articles.service';

@Component({
  selector: 'app-article-card-preview',
  standalone: true,
  imports: [NgIconComponent, RouterLink],
  providers: [provideIcons({ lucideArrowRight })],
  templateUrl: './article-card-preview.html',
  styleUrl: './article-card-preview.css',
})

export class ArticleCardPreview {
  article = input.required<Article>();
}
