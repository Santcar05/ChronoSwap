import { Injectable, inject } from '@angular/core';
import { Message } from '../../model/Message';
import { MessageRepository } from '../../repositories/MessageRepository';

@Injectable({ providedIn: 'root' })
export class MessageUseCase {
  constructor(private repo: MessageRepository = inject(MessageRepository)) {}
  getMessagesByChat(chatId: string): Message[] {
    return this.repo.findByChat(chatId);
  }

  getMessageById(id: string) {
    return this.repo.findById(id);
  }

  sendMessage(message: Message) {
    this.repo.create(message);
  }
}
