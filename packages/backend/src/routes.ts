import { Router } from 'express';
import { ChatController } from './controllers/ChatController';

export function createChatRouter(chatController: ChatController): Router {
  const router = Router();

  router.post('/send', async (req, res, next) => {
    try {
      await chatController.sendMessage(req, res);
    } catch (error) {
      next(error);
    }
  });

  router.get('/history', async (req, res, next) => {
    try {
      await chatController.getHistory(req, res);
    } catch (error) {
      next(error);
    }
  });

  return router;
}