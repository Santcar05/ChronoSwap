import { Injectable, inject } from '@angular/core';
import { Chat } from '../../model/Chat';
import { ChatRepository } from '../../repositories/ChatRepository';

@Injectable({ providedIn: 'root' })
export class ChatUseCase {
  constructor(private repo: ChatRepository = inject(ChatRepository)) {}
  getAllChats(): Chat[] {
    return this.repo.findAll();
  }

  getChatById(id: string) {
    return this.repo.findById(id);
  }

  getChatsByUser(userId: string): Chat[] {
    return this.repo.findByUser(userId);
  }

  createChat(chat: Chat) {
    this.repo.create(chat);
  }
}
