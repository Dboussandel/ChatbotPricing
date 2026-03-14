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
} from "@chakra-ui/react";
import { Message } from "@mini-chat/shared";
import { useChat } from "../hooks/useChat";

const Chat: React.FC = () => {
  const [input, setInput] = useState("");
  const { messages, isLoading, error, sendMessage, clearError } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const toast = useToast();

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

      {error && (
        <Alert status="error" mb={4}>
          <AlertIcon />
          {error}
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
