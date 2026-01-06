import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-exchange-session-card',
  imports: [CommonModule],
  templateUrl: './exchange-session-card.html',
  styleUrl: './exchange-session-card.css',
})
export class ExchangeSessionCard {
  @Input() avatar!: string;
  @Input() title!: string;
  @Input() subtitle!: string;

  @Input() status!: 'scheduled' | 'pending';

  // Actions
  @Output() accept = new EventEmitter<void>();
  @Output() decline = new EventEmitter<void>();
  @Output() chat = new EventEmitter<void>();
  @Output() video = new EventEmitter<void>();
}
