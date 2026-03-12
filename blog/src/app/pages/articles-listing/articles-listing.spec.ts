import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArticlesListing } from './articles-listing';

describe('ArticlesListing', () => {
  let component: ArticlesListing;
  let fixture: ComponentFixture<ArticlesListing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArticlesListing],
    }).compileComponents();

    fixture = TestBed.createComponent(ArticlesListing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
