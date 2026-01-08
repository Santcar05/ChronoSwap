import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CategoryOption } from '../category-option/category-option';

@Component({
  selector: 'app-filter-search',
  imports: [CommonModule, CategoryOption],
  templateUrl: './filter-search.html',
  styleUrl: './filter-search.css',
})
export class FilterSearch {
  categories = ['Technology', 'Design', 'Business', 'Marketing', 'Development', 'Photography'];
  selectedOption: string | null = null;
  selectOption() {
    // Logic to handle option selection can be added here
    console.log('Selected option:', this.selectedOption);
  }
}
