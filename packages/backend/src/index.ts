import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from '../swagger.json';
import { container } from './container';
import { createChatRouter } from './routes';
import { config } from '@mini-chat/shared';

const app = express();

app.use(helmet({ contentSecurityPolicy: false }));

const corsOptions = {
  origin: (origin: string | undefined, callback: (err: Error | null, allow?: boolean) => void) => {
    callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
app.use(cors(corsOptions));
app.options('*', cors(corsOptions));

app.use(morgan('combined'));
app.use(express.json({ limit: config.maxRequestSize }));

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

app.use(rateLimiter);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

const chatController = container.resolve('chatController');
app.use('/api/chat', createChatRouter(chatController));

app.get('/health', (req, res) => {
  res.json({ status: 'OK', port: config.port });
});

app.get('/api', (req, res) => {
  res.json({ message: 'Mini Chat API is running' });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('[Error Handler]', err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

app.listen(config.port, () => {
  console.log(`[Backend] Server running on port ${config.port}`);
  console.log(`[Backend] Health check: http://localhost:${config.port}/health`);
  console.log(`[Backend] Swagger UI: http://localhost:${config.port}/api-docs`);
  console.log(`[Backend] API Chat: http://localhost:${config.port}/api/chat`);
});