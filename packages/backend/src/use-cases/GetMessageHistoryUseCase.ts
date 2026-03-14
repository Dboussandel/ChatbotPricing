import { Message } from '../entities/Message';
import { IMessageRepository } from '../infrastructure/interfaces/IMessageRepository';

export class GetMessageHistoryUseCase {
  constructor(private messageRepo: IMessageRepository) {}

  async execute(): Promise<Message[]> {
    return await this.messageRepo.getAll();
  }
}