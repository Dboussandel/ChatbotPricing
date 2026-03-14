import { Message } from '../../domain/entities/Message';
import { IChatRepository } from '../../domain/repositories/IChatRepository';

export class GetMessageHistoryUseCase {
  constructor(private chatRepository: IChatRepository) {}

  async execute(): Promise<Message[]> {
    return await this.chatRepository.getMessageHistory();
  }
}