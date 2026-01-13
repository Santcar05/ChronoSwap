import { Injectable } from '@angular/core';
import { Message } from '../../../domain/model/Message';
import { MessageRepository } from '../../../domain/repositories/MessageRepository';
import { MESSAGES } from '../../mocks/message-mock';
@Injectable({ providedIn: 'root' })
export class MessageMockRepository implements MessageRepository {
  private messages = [...MESSAGES];

  findByChat(chatId: string) {
    return this.messages.filter((m) => m.chatId === chatId);
  }

  findById(id: string) {
    return this.messages.find((m) => m.id === id);
  }

  create(message: Message) {
    this.messages.push(message);
  }
}
