import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  VStack,
  HStack,
  Input,
  Button,
  Text,
  Alert,
  AlertIcon,
  useToast,
  Code,
} from "@chakra-ui/react";
import { config } from "@mini-chat/shared";
import { useChat } from "../hooks/useChat";

const Chat: React.FC = () => {
  const [input, setInput] = useState("");
  const { messages, isLoading, error, sendMessage, clearError, retryLastMessage, hasFailedMessage } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const toast = useToast();

  useEffect(() => {
    console.log("[Chat] Config loaded:", {
      apiBaseUrl: config.apiBaseUrl,
      timeout: config.requestTimeout,
    });
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    clearError();
    try {
      await sendMessage(input.trim());
      setInput("");
    } catch (err) {
      toast({
        title: "Error",
        description: "Failed to send message.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !isLoading) {
      handleSend();
    }
  };

  const getErrorDetails = (errorMessage: string | null) => {
    if (!errorMessage) return null;

    if (errorMessage.includes("No response from server")) {
      return {
        title: "🌐 Server Connection Failed",
        description: "The server is not responding. Please check if the backend is running.",
        icon: "⚠️",
        suggestions: [
          "1. Make sure backend is running: npm run dev",
          "2. Check if port 3002 is available",
          "3. Verify network connectivity"
        ]
      };
    }

    if (errorMessage.includes("status")) {
      const statusMatch = errorMessage.match(/(\d{3})/);
      const status = statusMatch ? statusMatch[1] : "unknown";
      return {
        title: `🚫 Server Error (${status})`,
        description: "The server returned an error response.",
        icon: "⚠️",
        suggestions: [
          "1. Check the browser console (F12) for details",
          "2. Verify your message is valid",
          "3. Try again or contact support"
        ]
      };
    }

    if (errorMessage.includes("empty")) {
      return {
        title: "📝 Invalid Message",
        description: "Your message appears to be empty.",
        icon: "ℹ️",
        suggestions: ["Type a message and try again"]
      };
    }

    return {
      title: "❌ Error",
      description: errorMessage,
      icon: "⚠️",
      suggestions: ["Check the console for more details", "Try again"]
    };
  };

  const errorDetails = getErrorDetails(error);

  return (
    <Box
      borderWidth={1}
      borderRadius="lg"
      p={4}
      bg="white"
      shadow="md"
      maxH="600px"
      display="flex"
      flexDirection="column"
    >
      <VStack flex={1} spacing={4} align="stretch" overflowY="auto" mb={4}>
        {messages.map((message) => (
          <Box
            key={message.id}
            alignSelf={message.isUser ? "flex-end" : "flex-start"}
            maxW="70%"
          >
            <Box
              bg={message.isUser ? "blue.500" : "gray.200"}
              color={message.isUser ? "white" : "black"}
              px={3}
              py={2}
              borderRadius="lg"
              shadow="sm"
            >
              <Text>{message.text}</Text>
              <Text fontSize="xs" opacity={0.7} mt={1}>
                {new Date(message.timestamp).toLocaleTimeString()}
              </Text>
            </Box>
          </Box>
        ))}
        <div ref={messagesEndRef} />
      </VStack>

      {error && errorDetails && (
        <Alert
          status="error"
          mb={4}
          flexDirection="column"
          alignItems="flex-start"
          borderRadius="md"
          borderLeft="4px solid"
          borderColor="red.500"
        >
          <HStack mb={3} width="100%">
            <Text fontSize="lg">{errorDetails.icon}</Text>
            <Text fontWeight="bold" fontSize="lg">{errorDetails.title}</Text>
          </HStack>
          
          <Text mb={3} fontSize="sm">{errorDetails.description}</Text>

          <Box bg="red.50" p={3} borderRadius="md" width="100%" mb={3} fontSize="xs">
            <Text fontWeight="bold" mb={2}>💡 Suggestions:</Text>
            {errorDetails.suggestions.map((suggestion, idx) => (
              <Text key={idx} mb={1}>{suggestion}</Text>
            ))}
          </Box>

          <Box bg="gray.100" p={2} borderRadius="md" width="100%" fontSize="xs" mb={3}>
            <Text mb={1}>
              <strong>📍 API URL:</strong> <Code>{config.apiBaseUrl}</Code>
            </Text>
            <Text mb={1}>
              <strong>⏱️ Timeout:</strong> {config.requestTimeout}ms
            </Text>
            <Text color="gray.600">
              📖 Open browser console (F12) → Console tab for detailed logs
            </Text>
          </Box>

          <HStack spacing={2} width="100%">
            {hasFailedMessage && (
              <Button
                size="sm"
                colorScheme="blue"
                onClick={retryLastMessage}
                isLoading={isLoading}
              >
                🔄 Retry
              </Button>
            )}
            <Button
              size="sm"
              colorScheme="gray"
              onClick={clearError}
            >
              ✖ Dismiss
            </Button>
          </HStack>
        </Alert>
      )}

      <HStack>
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type your message..."
          isDisabled={isLoading}
        />
        <Button
          colorScheme="blue"
          onClick={handleSend}
          isLoading={isLoading}
          loadingText="Sending"
        >
          Send
        </Button>
      </HStack>
    </Box>
  );
};

export default Chat;
