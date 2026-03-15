import axios from 'axios';
import { config } from '@mini-chat/shared';

class HttpClient {
  async post(url: string, data: any) {
    try {
      const fullUrl = `${config.apiBaseUrl}${url}`;
      console.log(`[POST] URL: ${fullUrl}`, { data, timeout: config.requestTimeout });
      const response = await axios.post(fullUrl, data, {
        timeout: config.requestTimeout,
      });
      console.log(`[POST] Success:`, response.status);
      return response.data;
    } catch (error: any) {
      const errorMsg = this.formatError(error, 'POST');
      console.error(`[POST] Error:`, errorMsg);
      throw new Error(errorMsg);
    }
  }

  async get(url: string) {
    try {
      const fullUrl = `${config.apiBaseUrl}${url}`;
      console.log(`[GET] URL: ${fullUrl}`, { timeout: config.requestTimeout });
      const response = await axios.get(fullUrl, {
        timeout: config.requestTimeout,
      });
      console.log(`[GET] Success:`, response.status);
      return response.data;
    } catch (error: any) {
      const errorMsg = this.formatError(error, 'GET');
      console.error(`[GET] Error:`, errorMsg);
      throw new Error(errorMsg);
    }
  }

  private formatError(error: any, method: string): string {
    if (error.response) {
      return `${method} failed: ${error.response.status} ${error.response.statusText}`;
    } else if (error.request) {
      return `${method} failed: No response from server at ${error.config?.url}. Backend may be down.`;
    } else if (error.message) {
      return `${method} error: ${error.message}`;
    }
    return `${method} failed: Unknown error`;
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