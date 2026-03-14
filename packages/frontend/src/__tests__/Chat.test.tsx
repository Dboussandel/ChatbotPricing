import "@testing-library/jest-dom";
import React from "react";
import { render, screen } from "@testing-library/react";
import Chat from "../presentation/components/Chat";

// Mock scrollIntoView
Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
  writable: true,
  value: jest.fn(),
});

// Mock Chakra UI components
jest.mock("@chakra-ui/react", () => ({
  Box: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  VStack: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  HStack: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  Input: (props: any) => <input {...props} />,
  Button: ({ children, ...props }: any) => (
    <button {...props}>{children}</button>
  ),
  Text: ({ children, ...props }: any) => <span {...props}>{children}</span>,
  Alert: ({ children, ...props }: any) => <div {...props}>{children}</div>,
  AlertIcon: () => <span>!</span>,
  useToast: () => jest.fn(),
}));

// Mock the DependencyContainer to avoid module resolution issues
jest.mock("../DependencyContainer", () => ({
  DependencyContainer: {
    getInstance: () => ({
      getSendMessageUseCase: () => ({
        execute: jest.fn().mockResolvedValue({
          id: "1",
          text: "Hello from bot",
          isUser: false,
          timestamp: new Date(),
        }),
      }),
      getGetMessageHistoryUseCase: () => ({
        execute: jest.fn().mockResolvedValue([]),
      }),
    }),
  },
}));

describe("Chat Component", () => {
  it("renders chat interface", () => {
    render(<Chat />);
    expect(
      screen.getByPlaceholderText("Type your message..."),
    ).toBeInTheDocument();
    expect(screen.getByText("Send")).toBeInTheDocument();
  });
});
