import { ChatController } from '../controllers/ChatController';
import { ProcessMessageUseCase } from '../use-cases/ProcessMessageUseCase';
import { GetMessageHistoryUseCase } from '../use-cases/GetMessageHistoryUseCase';
import { Message } from '../entities/Message';
import { Request, Response } from 'express';

describe('ChatController', () => {
  let chatController: ChatController;
  let mockProcessMessageUseCase: any;
  let mockGetMessageHistoryUseCase: any;
  let mockRequest: any;
  let mockResponse: any;

  beforeEach(() => {
    mockProcessMessageUseCase = {
      execute: jest.fn(),
    };

    mockGetMessageHistoryUseCase = {
      execute: jest.fn(),
    };

    mockRequest = {
      body: {},
    };

    mockResponse = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn().mockReturnThis(),
    };

    chatController = new ChatController(
      mockProcessMessageUseCase,
      mockGetMessageHistoryUseCase
    );
  });

  describe('sendMessage', () => {
    it('should handle valid message and send response', async () => {
      const botMessage = new Message('2', 'Our pricing starts at $9.99/month', false, new Date());

      mockRequest.body = { message: 'What is the pricing?' };
      mockProcessMessageUseCase.execute.mockResolvedValue(botMessage);

      await chatController.sendMessage(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.json).toHaveBeenCalledWith({ message: botMessage });
    });

    it('should reject empty message', async () => {
      mockRequest.body = { message: '' };

      await chatController.sendMessage(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(400);
    });

    it('should reject whitespace-only message', async () => {
      mockRequest.body = { message: '   \n\t  ' };

      await chatController.sendMessage(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(400);
    });

    it('should reject non-string message', async () => {
      mockRequest.body = { message: 123 };

      await chatController.sendMessage(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(400);
    });

    it('should handle use case errors gracefully', async () => {
      mockRequest.body = { message: 'Valid message' };
      mockProcessMessageUseCase.execute.mockRejectedValue(new Error('Database error'));

      await chatController.sendMessage(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.stringContaining('Database error'),
        })
      );
    });
  });

  describe('getHistory', () => {
    it('should return complete message history', async () => {
      const mockMessages = [
        new Message('1', 'Hello', true, new Date()),
        new Message('2', 'Hi there!', false, new Date()),
        new Message('3', 'How are you?', true, new Date()),
      ];

      mockGetMessageHistoryUseCase.execute.mockResolvedValue(mockMessages);

      await chatController.getHistory(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.json).toHaveBeenCalledWith({ messages: mockMessages });
    });

    it('should return empty array when no history exists', async () => {
      mockGetMessageHistoryUseCase.execute.mockResolvedValue([]);

      await chatController.getHistory(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.json).toHaveBeenCalledWith({ messages: [] });
    });

    it('should handle repository errors', async () => {
      mockGetMessageHistoryUseCase.execute.mockRejectedValue(
        new Error('Database connection failed')
      );

      await chatController.getHistory(mockRequest as Request, mockResponse as Response);

      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          error: expect.stringContaining('Database connection failed'),
        })
      );
    });
  });
});
