import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { container } from './container';
import { createChatRouter } from './routes';
import { config } from '@mini-chat/shared';

const app = express();
const rateLimits = new Map<string, { count: number; last: number }>();
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX = 60;

function rateLimiter(req: Request, res: Response, next: NextFunction) {
  const ip = req.ip || (req.headers['x-forwarded-for'] as string) || 'unknown';
  const now = Date.now();
  const state = rateLimits.get(ip) || { count: 0, last: now };
  if (now - state.last > RATE_WINDOW_MS) {
    state.count = 1;
    state.last = now;
  } else {
    state.count += 1;
  }
  rateLimits.set(ip, state);
  if (state.count > RATE_MAX) {
    res.status(429).json({ error: 'Too many requests' });
    return;
  }
  next();
}

app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: config.allowedOrigins }));
app.use(morgan('combined'));
app.use(express.json({ limit: config.maxRequestSize }));
app.use(rateLimiter);

const chatController = container.resolve('chatController');
app.use('/api/chat', createChatRouter(chatController));

app.get('/health', (req, res) => {
  res.json({ status: 'OK' });
});

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});