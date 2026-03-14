import { Message as SharedMessage } from '@mini-chat/shared';

export class Message implements SharedMessage {
  constructor(
    public id: string,
    public text: string,
    public isUser: boolean,
    public timestamp: Date
  ) {}
}