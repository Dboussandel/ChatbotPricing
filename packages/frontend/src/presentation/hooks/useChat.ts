import { useState, useCallback, useEffect } from 'react';
import { Message } from '@mini-chat/shared';
import { DependencyContainer } from '../../DependencyContainer';

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const container = DependencyContainer.getInstance();
  const sendMessageUseCase = container.getSendMessageUseCase();
  const getMessageHistoryUseCase = container.getGetMessageHistoryUseCase();

  useEffect(() => {
    loadHistory();
  }, []);

  const sendMessage = useCallback(async (text: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // Add user message immediately for better UX
      const userMessage: Message = {
        id: Date.now().toString(),
        text,
        isUser: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, userMessage]);

      // Send message and get bot response
      const response = await sendMessageUseCase.execute(text);
      setMessages(prev => [...prev, response]);
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
      // Remove the user message if sending failed
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  }, [sendMessageUseCase]);

  const loadHistory = useCallback(async () => {
    try {
      const history = await getMessageHistoryUseCase.execute();
      setMessages(history);
    } catch (err: any) {
      setError('Failed to load message history');
    }
  }, [getMessageHistoryUseCase]);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    loadMessageHistory: loadHistory,
    clearError: () => setError(null),
  };
};