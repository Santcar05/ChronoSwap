import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ExchangeChatCard } from '../exchange-chat-card/exchange-chat-card';
import { ExchangeStatus, ExchangeType } from '../../../../domain/model/types/types';

@Component({
  selector: 'app-exchange-chat-list',
  imports: [CommonModule, ExchangeChatCard],
  templateUrl: './exchange-chat-list.html',
  styleUrl: './exchange-chat-list.css',
})
export class ExchangeChatList {
  exchanges = [
    {
      username: 'Laura UX',
      skill: 'UI/UX Design',
      type: 'INCOMING' as ExchangeType,
      status: 'PENDING' as ExchangeStatus,
      credits: 2,
      lastMessage: 'Hi! I’d love to learn your design workflow',
    },
    {
      username: 'Carlos Dev',
      skill: 'Docker Basics',
      type: 'OUTGOING' as ExchangeType,
      status: 'ACTIVE' as ExchangeStatus,
      credits: 1,
      lastMessage: 'Great! When can we start?',
    },
  ];
}
