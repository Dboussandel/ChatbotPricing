import { Message } from '../entities/Message';

export interface IChatRepository {
  sendMessage(message: string): Promise<Message>;
  getMessageHistory(): Promise<Message[]>;
}