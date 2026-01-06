import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-recommended-cards',
  imports: [CommonModule],
  templateUrl: './recommended-cards.html',
  styleUrl: './recommended-cards.css',
})
export class RecommendedCards {
  @Input() image!: string;
  @Input() title!: string;
  @Input() author!: string;
  @Input() category!: string;
  @Input() pricePerHour!: number;
  @Input() rating!: number;

  @Output() select = new EventEmitter<void>();
}
