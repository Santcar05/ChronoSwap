import { Chat } from '../model/Chat';

export abstract class ChatRepository {
  abstract findAll(): Chat[];
  abstract findById(id: string): Chat | undefined;
  abstract findByUser(userId: string): Chat[];
  abstract create(chat: Chat): void;
}
