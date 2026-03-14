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