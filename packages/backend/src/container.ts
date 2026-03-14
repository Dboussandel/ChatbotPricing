import { asClass, asFunction, createContainer, InjectionMode } from 'awilix';
import { PrismaClient } from '@prisma/client';
import { ChatController } from './controllers/ChatController';
import { ProcessMessageUseCase } from './use-cases/ProcessMessageUseCase';
import { GetMessageHistoryUseCase } from './use-cases/GetMessageHistoryUseCase';
import { MessageRepository } from './infrastructure/repositories/MessageRepository';
import { KeywordResponseRepository } from './infrastructure/repositories/KeywordResponseRepository';
import { Database } from './infrastructure/database/Database';

const container = createContainer({
  injectionMode: InjectionMode.CLASSIC,
});

container.register({
  database: asFunction(Database.getInstance).singleton(),
  prisma: asFunction(() => new PrismaClient()).scoped(),
  messageRepo: asClass(MessageRepository).scoped(),
  keywordRepo: asClass(KeywordResponseRepository).scoped(),
  processMessageUseCase: asClass(ProcessMessageUseCase).scoped(),
  getMessageHistoryUseCase: asClass(GetMessageHistoryUseCase).scoped(),
  chatController: asClass(ChatController).scoped(),
});

export { container };