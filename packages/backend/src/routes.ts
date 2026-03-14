import { Router } from 'express';
import { ChatController } from './controllers/ChatController';

export function createChatRouter(chatController: ChatController): Router {
  const router = Router();

  router.post('/send', (req, res) => chatController.sendMessage(req, res));
  router.get('/history', (req, res) => chatController.getHistory(req, res));

  return router;
}