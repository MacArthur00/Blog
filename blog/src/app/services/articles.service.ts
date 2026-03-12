import { Injectable, signal } from '@angular/core';

export interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  tags: string[];
  date: Date;
  content: ArticleSection[];
}

export interface ArticleSection {
  type: 'heading' | 'paragraph';
  level?: number; // pour les headings
  text: string;
}

@Injectable({
  providedIn: 'root',
})

export class ArticlesService {
  private articles = signal<Article[]>(this.generateMockArticles());

  getArticles() {
    return this.articles;
  }

  getArticlesPage(page: number, pageSize: number = 6): Article[] {
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return this.articles().slice(startIndex, endIndex);
  }

  getTotalArticles(): number {
    return this.articles().length;
  }

  getArticleById(id: number): Article | undefined {
    return this.articles().find(article => article.id === id);
  }

  getArticleBySlug(slug: string): Article | undefined {
    return this.articles().find(article => article.slug === slug);
  }

  private generateMockArticles(): Article[] {
    const articles: Article[] = [];
    const categories = ['Technologie', 'Développement', 'Design', 'Business', 'Science'];
    const tags = ['Angular', 'TypeScript', 'JavaScript', 'Web', 'Mobile', 'IA', 'Cloud', 'DevOps'];

    for (let i = 1; i <= 50; i++) {
      articles.push({
        id: i,
        title: `Article ${i} : ${this.getRandomTitle()}`,
        slug: `article-${i}`,
        excerpt: `Ceci est un extrait de l'article ${i}. ${this.getRandomExcerpt()}`,
        category: categories[Math.floor(Math.random() * categories.length)],
        tags: this.getRandomTags(tags),
        date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
        content: this.generateRandomContent(),
      });
    }

    return articles;
  }

  private generateRandomContent(): ArticleSection[] {
    const paragraphTexts = [
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
      'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
      'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
      'Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
      'Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.',
      'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.',
      'Eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet.',
    ];

    const headings = [
      'Introduction',
      'Concepts fondamentaux',
      'Mise en pratique',
      'Exemples concrets',
      'Meilleures pratiques',
      'Conclusion et perspectives',
    ];

    const sections: ArticleSection[] = [];

    // Introduction
    sections.push({
      type: 'paragraph',
      text: paragraphTexts[0],
    });

    // Sections aléatoires
    const numSections = Math.floor(Math.random() * 3) + 2;
    for (let i = 0; i < numSections; i++) {
      const headingIndex = Math.floor(Math.random() * headings.length);
      sections.push({
        type: 'heading',
        level: 2,
        text: headings[headingIndex],
      });

      // 2-3 paragraphes par section
      const numParagraphs = Math.floor(Math.random() * 2) + 2;
      for (let j = 0; j < numParagraphs; j++) {
        const paraIndex = Math.floor(Math.random() * paragraphTexts.length);
        sections.push({
          type: 'paragraph',
          text: paragraphTexts[paraIndex],
        });
      }

      // Ajouter occasionnellement une sous-section
      if (Math.random() > 0.6) {
        sections.push({
          type: 'heading',
          level: 3,
          text: 'Sous-section importante',
        });
        sections.push({
          type: 'paragraph',
          text: paragraphTexts[Math.floor(Math.random() * paragraphTexts.length)],
        });
      }
    }

    return sections;
  }

  private getRandomTitle(): string {
    const titles = [
      'Les dernières tendances en développement web',
      'Comment optimiser les performances de votre application',
      "Introduction aux nouvelles fonctionnalités d'Angular",
      'Meilleures pratiques pour le développement mobile',
      "L'avenir de l'intelligence artificielle dans le développement",
    ];
    return titles[Math.floor(Math.random() * titles.length)];
  }

  private getRandomExcerpt(): string {
    const excerpts = [
      'Découvrez les nouvelles approches pour créer des applications modernes.',
      "Apprenez à améliorer l'expérience utilisateur avec ces techniques avancées.",
      'Explorez les possibilités offertes par les dernières technologies.',
      'Maîtrisez les outils essentiels pour le développement professionnel.',
    ];
    return excerpts[Math.floor(Math.random() * excerpts.length)];
  }

  private getRandomTags(tags: string[]): string[] {
    const numTags = Math.floor(Math.random() * 3) + 1;
    const shuffled = [...tags].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, numTags);
  }
}
