import { PrismaClient } from '@prisma/client';
import { Message } from '../../entities/Message';
import { IMessageRepository } from '../interfaces/IMessageRepository';

export class MessageRepository implements IMessageRepository {
  constructor(private prisma: PrismaClient) {}

  async save(message: Message): Promise<void> {
    await this.prisma.message.create({
      data: {
        id: message.id,
        text: message.text,
        isUser: message.isUser,
        timestamp: message.timestamp,
      },
    });
  }

  async getAll(): Promise<Message[]> {
    const messages = await this.prisma.message.findMany({
      orderBy: { timestamp: 'asc' },
    });
    return messages.map(m => new Message(m.id, m.text, m.isUser, m.timestamp));
  }
}