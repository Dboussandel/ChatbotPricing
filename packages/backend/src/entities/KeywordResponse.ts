import { KeywordResponse as SharedKeywordResponse } from '@mini-chat/shared';

export class KeywordResponse implements SharedKeywordResponse {
  constructor(
    public id: string,
    public keywords: string[],
    public response: string
  ) {}
}