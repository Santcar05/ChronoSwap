import { Message } from '../model/Message';

export abstract class MessageRepository {
  abstract findByChat(chatId: string): Message[];
  abstract findById(id: string): Message | undefined;
  abstract create(message: Message): void;
}
