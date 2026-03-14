import { Message } from '../entities/Message';
import { IMessageRepository } from '../infrastructure/interfaces/IMessageRepository';
import { IKeywordResponseRepository } from '../infrastructure/interfaces/IKeywordResponseRepository';

export class ProcessMessageUseCase {
  constructor(
    private messageRepo: IMessageRepository,
    private keywordRepo: IKeywordResponseRepository
  ) {}

  async execute(userMessage: string): Promise<Message> {
    const userMsg = new Message(
      this.generateId(),
      userMessage,
      true,
      new Date()
    );

    await this.messageRepo.save(userMsg);

    const keywords = this.extractKeywords(userMessage);
    const keywordResponse = await this.keywordRepo.findByKeywords(keywords);

    const botResponse = keywordResponse
      ? keywordResponse.response
      : 'I\'m sorry, I don\'t understand that. Can you please rephrase?';

    const botMsg = new Message(
      this.generateId(),
      botResponse,
      false,
      new Date()
    );

    await this.messageRepo.save(botMsg);

    return botMsg;
  }

  private extractKeywords(message: string): string[] {
    return message.toLowerCase().split(/\s+/);
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}