import { ProcessMessageUseCase } from '../use-cases/ProcessMessageUseCase';
import { Message } from '../entities/Message';
import { KeywordResponse } from '../entities/KeywordResponse';

describe('ProcessMessageUseCase', () => {
  let useCase: ProcessMessageUseCase;
  let mockMessageRepo: any;
  let mockKeywordRepo: any;

  beforeEach(() => {
    mockMessageRepo = {
      save: jest.fn(),
    };
    mockKeywordRepo = {
      findByKeywords: jest.fn(),
    };
    useCase = new ProcessMessageUseCase(mockMessageRepo, mockKeywordRepo);
  });

  it('should process a message with known keywords', async () => {
    const userMessage = 'What is the price?';
    const keywordResponse = new KeywordResponse('1', ['price'], 'Our pricing starts at $9.99/month');

    mockKeywordRepo.findByKeywords.mockResolvedValue(keywordResponse);

    const result = await useCase.execute(userMessage);

    expect(mockMessageRepo.save).toHaveBeenCalledTimes(2);
    expect(result.text).toBe('Our pricing starts at $9.99/month');
    expect(result.isUser).toBe(false);
  });

  it('should return default response for unknown keywords', async () => {
    mockKeywordRepo.findByKeywords.mockResolvedValue(null);

    const result = await useCase.execute('Unknown message');

    expect(result.text).toBe('I\'m sorry, I don\'t understand that. Can you please rephrase?');
  });
});