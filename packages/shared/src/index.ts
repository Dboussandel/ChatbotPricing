export interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export interface KeywordResponse {
  id: string;
  keywords: string[];
  response: string;
}

export interface ChatRequest {
  message: string;
}

export interface ChatResponse {
  message: Message;
}

export interface AppConfig {
  port: number;
  nodeEnv: 'development' | 'production' | 'test';
  apiBaseUrl: string;
  allowedOrigins: string[];
  requestTimeout: number;
  maxRequestSize: string;
}

function parsePort(value?: string, fallback = 3002): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed > 0 && parsed < 65536 ? parsed : fallback;
}

function parseAllowedOrigins(value?: string): string[] {
  if (!value) return ['*'];
  return value.split(',').map(o => o.trim()).filter(Boolean);
}

function normalizeUrl(url: string, isLocalhost: boolean): string {
  try {
    const parsed = new URL(url);
    if (!isLocalhost && parsed.protocol === 'http:') {
      parsed.protocol = 'https:';
    }
    return parsed.toString().replace(/\/$/, '');
  } catch {
    return url;
  }
}

function buildConfig(): AppConfig {
  const apiUrl = process.env.REACT_APP_API_URL || process.env.API_URL || 'http://localhost:3002/api';
  const isLocalhost = process.env.NODE_ENV !== 'production';
  
  return {
    port: parsePort(process.env.PORT, 3002),
    nodeEnv: (process.env.NODE_ENV || 'development') as AppConfig['nodeEnv'],
    apiBaseUrl: normalizeUrl(apiUrl, isLocalhost),
    allowedOrigins: parseAllowedOrigins(process.env.ALLOWED_ORIGINS),
    requestTimeout: Number(process.env.REQUEST_TIMEOUT) || 10000,
    maxRequestSize: process.env.MAX_REQUEST_SIZE || '10kb',
  };
}

export const config: AppConfig = buildConfig();