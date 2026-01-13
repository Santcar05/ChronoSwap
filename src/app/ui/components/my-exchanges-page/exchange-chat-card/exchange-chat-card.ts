import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ExchangeType } from '../../../../domain/model/types/types';
import { ExchangeStatus } from '../../../../domain/model/types/types';
@Component({
  selector: 'app-exchange-chat-card',
  imports: [CommonModule],
  templateUrl: './exchange-chat-card.html',
  styleUrl: './exchange-chat-card.css',
})
export class ExchangeChatCard {
  @Input() username!: string;
  @Input() skill!: string;
  @Input() type!: ExchangeType;
  @Input() status!: ExchangeStatus;
  @Input() credits!: number;
  @Input() lastMessage!: string;
}
