import { KeywordResponse } from '../../entities/KeywordResponse';

export interface IKeywordResponseRepository {
  getAll(): Promise<KeywordResponse[]>;
  findByKeywords(keywords: string[]): Promise<KeywordResponse | null>;
}