import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ExchangeChatList } from '../exchange-chat-list/exchange-chat-list';
import { ExchangeChatRoom } from '../exchange-chat-room/exchange-chat-room';

@Component({
  selector: 'app-my-exchanges',
  imports: [CommonModule, ExchangeChatList, ExchangeChatRoom],
  templateUrl: './my-exchanges.html',
  styleUrl: './my-exchanges.css',
})
export class MyExchanges {}
