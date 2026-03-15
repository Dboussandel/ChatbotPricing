import { Request, Response } from 'express';
import { ProcessMessageUseCase } from '../use-cases/ProcessMessageUseCase';
import { GetMessageHistoryUseCase } from '../use-cases/GetMessageHistoryUseCase';
import { ChatRequest, ChatResponse } from '@mini-chat/shared';

export class ChatController {
  constructor(
    private processMessageUseCase: ProcessMessageUseCase,
    private getMessageHistoryUseCase: GetMessageHistoryUseCase
  ) {}

  async sendMessage(req: Request, res: Response): Promise<void> {
    try {
      const { message }: ChatRequest = req.body;

      if (!message || typeof message !== 'string' || message.trim() === '') {
        console.warn('[Chat] Invalid message received:', message);
        res.status(400).json({ error: 'Invalid message' });
        return;
      }

      const botMessage = await this.processMessageUseCase.execute(message.trim());
      const response: ChatResponse = { message: botMessage };
      res.json(response);
    } catch (error: any) {
      console.error('[Chat] Error sending message:', error.message);
      res.status(500).json({ error: 'Internal server error: ' + error.message });
    }
  }

  async getHistory(req: Request, res: Response): Promise<void> {
    try {
      const messages = await this.getMessageHistoryUseCase.execute();
      res.json({ messages });
    } catch (error: any) {
      console.error('[Chat] Error fetching history:', error.message);
      res.status(500).json({ error: 'Internal server error: ' + error.message });
    }
  }
}