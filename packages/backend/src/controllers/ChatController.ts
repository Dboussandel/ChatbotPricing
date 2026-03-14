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
        res.status(400).json({ error: 'Invalid message' });
        return;
      }

      const botMessage = await this.processMessageUseCase.execute(message.trim());

      const response: ChatResponse = { message: botMessage };
      res.json(response);
    } catch (error) {
      console.error('Error processing message:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }

  async getHistory(req: Request, res: Response): Promise<void> {
    try {
      const messages = await this.getMessageHistoryUseCase.execute();
      res.json({ messages });
    } catch (error) {
      console.error('Error getting history:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
}