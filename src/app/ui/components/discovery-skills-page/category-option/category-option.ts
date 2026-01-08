import { CommonModule } from '@angular/common';
import { Component, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-category-option',
  imports: [CommonModule],
  templateUrl: './category-option.html',
  styleUrl: './category-option.css',
})
export class CategoryOption {
  selected: boolean = false;
  select = new EventEmitter<void>();

  selectOption() {
    this.selected = !this.selected;
    this.select.emit();
  }
}
