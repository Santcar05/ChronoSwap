import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-exchange-chat-room',
  imports: [CommonModule, FormsModule],
  templateUrl: './exchange-chat-room.html',
  styleUrl: './exchange-chat-room.css',
})
export class ExchangeChatRoom {
  @Input() username!: string;
  @Input() skill!: string;

  message = '';

  messages = [
    { fromMe: false, text: 'Hi! I’m interested in learning this skill 😊', time: '10:32' },
    { fromMe: true, text: 'Great! I’d be happy to help.', time: '10:34' },
    { fromMe: false, text: 'How long is a session usually?', time: '10:35' },
  ];

  sendMessage() {
    if (!this.message.trim()) return;

    this.messages.push({
      fromMe: true,
      text: this.message,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    this.message = '';
  }
}
