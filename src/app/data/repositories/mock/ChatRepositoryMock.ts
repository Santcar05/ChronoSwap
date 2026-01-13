import { Injectable } from '@angular/core';
import { Chat } from '../../../domain/model/Chat';
import { ChatRepository } from '../../../domain/repositories/ChatRepository';
import { CHATS } from '../../mocks/chat-mock';

@Injectable({ providedIn: 'root' })
export class ChatMockRepository implements ChatRepository {
  private chats = [...CHATS];

  findAll() {
    return this.chats;
  }

  findById(id: string) {
    return this.chats.find((c) => c.id === id);
  }

  findByUser(userId: string) {
    return this.chats.filter((c) => c.userId1 === userId || c.userId2 === userId);
  }

  create(chat: Chat) {
    this.chats.push(chat);
  }
}
