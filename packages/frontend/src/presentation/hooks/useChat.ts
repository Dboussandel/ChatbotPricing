import { useState, useCallback, useEffect } from 'react';
import { Message } from '@mini-chat/shared';
import { DependencyContainer } from '../../DependencyContainer';

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);

  const container = DependencyContainer.getInstance();
  const sendMessageUseCase = container.getSendMessageUseCase();
  const getMessageHistoryUseCase = container.getGetMessageHistoryUseCase();

  const loadHistory = useCallback(async () => {
    try {
      const history = await getMessageHistoryUseCase.execute();
      setMessages(history);
    } catch (err: any) {
      setError('Failed to load message history');
    }
  }, [getMessageHistoryUseCase]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const sendMessage = useCallback(async (text: string) => {
    setIsLoading(true);
    setError(null);
    setLastFailedMessage(null);

    try {
      const userMessage: Message = {
        id: Date.now().toString(),
        text,
        isUser: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, userMessage]);

      const response = await sendMessageUseCase.execute(text);
      setMessages(prev => [...prev, response]);
    } catch (err: any) {
      setError(err.message || 'Failed to send message');
      setLastFailedMessage(text);
      setMessages(prev => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  }, [sendMessageUseCase]);

  const retryLastMessage = useCallback(async () => {
    if (lastFailedMessage) {
      await sendMessage(lastFailedMessage);
    }
  }, [lastFailedMessage, sendMessage]);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    loadMessageHistory: loadHistory,
    clearError: () => setError(null),
    retryLastMessage,
    hasFailedMessage: lastFailedMessage !== null,
  };
};