import { Message } from '../../domain/entities/Message';
import { IChatRepository } from '../../domain/repositories/IChatRepository';
import { HttpClient } from '../api/HttpClient';
import { ChatRequest, ChatResponse } from '@mini-chat/shared';

export class ChatRepository implements IChatRepository {
  constructor(private httpClient: HttpClient) {}

  async sendMessage(messageText: string): Promise<Message> {
    const request: ChatRequest = { message: messageText };
    const response: ChatResponse = await this.httpClient.post<ChatResponse>('/chat/send', request);

    return new Message(
      response.message.id,
      response.message.text,
      response.message.isUser,
      new Date(response.message.timestamp)
    );
  }

  async getMessageHistory(): Promise<Message[]> {
    const response = await this.httpClient.get<{ messages: any[] }>('/chat/history');

    return response.messages.map(msg =>
      new Message(msg.id, msg.text, msg.isUser, new Date(msg.timestamp))
    );
  }
}