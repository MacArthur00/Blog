import { Component, computed, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pagination',
  imports: [CommonModule],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})

export class Pagination {
  currentPage = input(1);
  totalPages = input(1);
  pageChanged = output<number>();

  getPages = computed(() => {
    const pages: number[] = [];
    const totalPagesValue = this.totalPages();
    const currentPageValue = this.currentPage();

    if (totalPagesValue <= 7) {
      for (let i = 1; i <= totalPagesValue; i++) {
        pages.push(i);
      }
    } else {
      if (currentPageValue <= 4) {
        for (let i = 1; i <= 5; i++) {
          pages.push(i);
        }
        pages.push(-1); // ellipsis
        pages.push(totalPagesValue);
      } else if (currentPageValue >= totalPagesValue - 3) {
        pages.push(1);
        pages.push(-1);
        for (let i = totalPagesValue - 4; i <= totalPagesValue; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push(-1);
        for (let i = currentPageValue - 1; i <= currentPageValue + 1; i++) {
          pages.push(i);
        }
        pages.push(-1);
        pages.push(totalPagesValue);
      }
    }

    return pages;
  });

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages()) {
      this.pageChanged.emit(page);
    }
  }

  previousPage() {
    this.goToPage(this.currentPage() - 1);
  }

  nextPage() {
    this.goToPage(this.currentPage() + 1);
  }
}
