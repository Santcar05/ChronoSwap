import { Message } from '../../domain/model/Message';

export const MESSAGES: Message[] = [
  {
    id: 'msg-1',
    chatId: 'chat-1',
    senderId: 'santiago@chronoswap.com',
    content: 'Hey Laura! I would love to learn Angular routing.',
    timestamp: new Date('2024-01-10T10:00:00'),
  },
  {
    id: 'msg-2',
    chatId: 'chat-1',
    senderId: 'laura@chronoswap.com',
    content: 'Sure! We can start with guards and lazy loading.',
    timestamp: new Date('2024-01-10T10:05:00'),
  },
  {
    id: 'msg-3',
    chatId: 'chat-2',
    senderId: 'carlos@chronoswap.com',
    content: 'Can you help me with SEO strategies?',
    timestamp: new Date('2024-01-12T14:20:00'),
  },
];
