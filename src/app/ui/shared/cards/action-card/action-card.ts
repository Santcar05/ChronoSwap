import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-action-card',
  imports: [CommonModule],
  templateUrl: './action-card.html',
  styleUrl: './action-card.css',
})
export class ActionCard {
  @Input() icon!: string;
  @Input() label!: string;
  @Input() dashed: boolean = false;

  @Output() action = new EventEmitter<void>();
}
