import { GetMessageHistoryUseCase } from '../use-cases/GetMessageHistoryUseCase';
import { Message } from '../entities/Message';

describe('GetMessageHistoryUseCase', () => {
  let getMessageHistoryUseCase: GetMessageHistoryUseCase;
  let mockMessageRepo: any;

  beforeEach(() => {
    mockMessageRepo = {
      getAll: jest.fn(),
    };

    getMessageHistoryUseCase = new GetMessageHistoryUseCase(mockMessageRepo);
  });

  describe('execute', () => {
    it('should return empty array when no messages exist', async () => {
      mockMessageRepo.getAll.mockResolvedValue([]);

      const result = await getMessageHistoryUseCase.execute();

      expect(result).toEqual([]);
      expect(mockMessageRepo.getAll).toHaveBeenCalledTimes(1);
    });

    it('should return all messages in chronological order', async () => {
      const date1 = new Date('2026-03-15T10:00:00');
      const date2 = new Date('2026-03-15T10:00:01');
      const date3 = new Date('2026-03-15T10:00:02');

      const mockMessages = [
        new Message('1', 'Hello', true, date1),
        new Message('2', 'Hi! How can I help?', false, date2),
        new Message('3', 'What is your pricing?', true, date3),
      ];

      mockMessageRepo.getAll.mockResolvedValue(mockMessages);

      const result = await getMessageHistoryUseCase.execute();

      expect(result).toHaveLength(3);
      expect(result).toEqual(mockMessages);
      expect(result[0].isUser).toBe(true);
      expect(result[1].isUser).toBe(false);
      expect(result[2].isUser).toBe(true);
    });

    it('should preserve message properties including timestamps', async () => {
      const timestamp = new Date('2026-03-15T15:30:45.123Z');
      const mockMessages = [
        new Message('msg1', 'Test message', true, timestamp),
      ];

      mockMessageRepo.getAll.mockResolvedValue(mockMessages);

      const result = await getMessageHistoryUseCase.execute();

      expect(result[0].timestamp).toEqual(timestamp);
      expect(result[0].text).toBe('Test message');
      expect(result[0].id).toBe('msg1');
    });

    it('should handle repository errors properly', async () => {
      const dbError = new Error('Database connection lost');
      mockMessageRepo.getAll.mockRejectedValue(dbError);

      await expect(getMessageHistoryUseCase.execute()).rejects.toThrow(
        'Database connection lost'
      );
    });

    it('should handle large message histories', async () => {
      const largeHistory = Array.from({ length: 1000 }, (_, i) =>
        new Message(`msg${i}`, `Message ${i}`, i % 2 === 0, new Date())
      );

      mockMessageRepo.getAll.mockResolvedValue(largeHistory);

      const result = await getMessageHistoryUseCase.execute();

      expect(result).toHaveLength(1000);
      expect(result[999].id).toBe('msg999');
    });
  });
});
