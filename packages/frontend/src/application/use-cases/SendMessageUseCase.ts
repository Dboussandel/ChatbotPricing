import { Message } from '../../domain/entities/Message';
import { IChatRepository } from '../../domain/repositories/IChatRepository';

export class SendMessageUseCase {
  constructor(private chatRepository: IChatRepository) {}

  async execute(messageText: string): Promise<Message> {
    if (!messageText || messageText.trim() === '') {
      throw new Error('Message cannot be empty');
    }

    return await this.chatRepository.sendMessage(messageText.trim());
  }
}