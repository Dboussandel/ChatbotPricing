import { PrismaClient } from '@prisma/client';
import { KeywordResponse } from '../../entities/KeywordResponse';
import { IKeywordResponseRepository } from '../interfaces/IKeywordResponseRepository';

export class KeywordResponseRepository implements IKeywordResponseRepository {
  constructor(private prisma: PrismaClient) {}

  async getAll(): Promise<KeywordResponse[]> {
    const responses = await this.prisma.keywordResponse.findMany();
    return responses.map(r => new KeywordResponse(r.id, JSON.parse(r.keywords), r.response));
  }

  async findByKeywords(keywords: string[]): Promise<KeywordResponse | null> {
    const responses = await this.getAll();
    for (const response of responses) {
      if (response.keywords.some(k => keywords.includes(k))) {
        return response;
      }
    }
    return null;
  }
}