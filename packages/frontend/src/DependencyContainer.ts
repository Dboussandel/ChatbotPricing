import axios from 'axios';
import { config } from '@mini-chat/shared';

class HttpClient {
  async post(url: string, data: any) {
    const response = await axios.post(`${config.apiBaseUrl}${url}`, data, {
      timeout: config.requestTimeout,
    });
    return response.data;
  }

  async get(url: string) {
    const response = await axios.get(`${config.apiBaseUrl}${url}`, {
      timeout: config.requestTimeout,
    });
    return response.data;
  }
}

class ChatRepository {
  constructor(private httpClient: HttpClient) {}

  async sendMessage(message: string) {
    return await this.httpClient.post('/chat/send', { message });
  }

  async getMessageHistory() {
    return await this.httpClient.get('/chat/history');
  }
}

class SendMessageUseCase {
  constructor(private chatRepository: ChatRepository) {}

  async execute(message: string) {
    const response = await this.chatRepository.sendMessage(message);
    return response.message;
  }
}

class GetMessageHistoryUseCase {
  constructor(private chatRepository: ChatRepository) {}

  async execute() {
    const response = await this.chatRepository.getMessageHistory();
    return response.messages || [];
  }
}

class DependencyContainer {
  private static instance: DependencyContainer;
  private httpClient: HttpClient;
  private chatRepository: ChatRepository;
  private sendMessageUseCase: SendMessageUseCase;
  private getMessageHistoryUseCase: GetMessageHistoryUseCase;

  private constructor() {
    this.httpClient = new HttpClient();
    this.chatRepository = new ChatRepository(this.httpClient);
    this.sendMessageUseCase = new SendMessageUseCase(this.chatRepository);
    this.getMessageHistoryUseCase = new GetMessageHistoryUseCase(this.chatRepository);
  }

  static getInstance(): DependencyContainer {
    if (!DependencyContainer.instance) {
      DependencyContainer.instance = new DependencyContainer();
    }
    return DependencyContainer.instance;
  }

  getSendMessageUseCase(): SendMessageUseCase {
    return this.sendMessageUseCase;
  }

  getGetMessageHistoryUseCase(): GetMessageHistoryUseCase {
    return this.getMessageHistoryUseCase;
  }
}

export { DependencyContainer };