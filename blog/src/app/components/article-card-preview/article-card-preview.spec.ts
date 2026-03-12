import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArticleCardPreview } from './article-card-preview';

describe('ArticleCardPreview', () => {
  let component: ArticleCardPreview;
  let fixture: ComponentFixture<ArticleCardPreview>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticleCardPreview],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticleCardPreview);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
