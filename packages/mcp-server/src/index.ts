import * as readline from 'readline';
import axios from 'axios';
import { Message } from '@mini-chat/shared';

const API_BASE_URL = process.env.API_URL || 'http://localhost:3001/api';

class ChatServer {
  private rl: readline.Interface;

  constructor() {
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: false,
    });

    this.setupMessageHandler();
  }

  private setupMessageHandler() {
    this.rl.on('line', async (line) => {
      try {
        const request = JSON.parse(line.trim());

        if (request.method === 'tools/list') {
          this.handleListTools(request);
        } else if (request.method === 'tools/call') {
          await this.handleCallTool(request);
        } else {
          this.sendError(request.id, -32601, 'Method not found');
        }
      } catch (error) {
        console.error('Error parsing request:', error);
        this.sendError(null, -32700, 'Parse error');
      }
    });
  }

  private handleListTools(request: any) {
    const response = {
      jsonrpc: '2.0',
      id: request.id,
      result: {
        tools: [
          {
            name: 'send_chat_message',
            description: 'Send a message to the chat support bot and get a response',
            inputSchema: {
              type: 'object',
              properties: {
                message: {
                  type: 'string',
                  description: 'The message to send to the chat bot',
                },
              },
              required: ['message'],
            },
          },
          {
            name: 'get_chat_history',
            description: 'Get the chat message history',
            inputSchema: {
              type: 'object',
              properties: {},
            },
          },
        ],
      },
    };
    console.log(JSON.stringify(response));
  }

  private async handleCallTool(request: any) {
    const { name, arguments: args } = request.params;

    try {
      let result;
      switch (name) {
        case 'send_chat_message':
          result = await this.handleSendMessage(args);
          break;
        case 'get_chat_history':
          result = await this.handleGetHistory();
          break;
        default:
          throw new Error(`Unknown tool: ${name}`);
      }

      const response = {
        jsonrpc: '2.0',
        id: request.id,
        result,
      };
      console.log(JSON.stringify(response));
    } catch (error: any) {
      this.sendError(request.id, -32603, error.message);
    }
  }

  private async handleSendMessage(args: { message: string }) {
    console.error(`Sending message: ${args.message}`);
    const response = await axios.post(`${API_BASE_URL}/chat/send`, {
      message: args.message,
    });

    console.error(`Received response: ${response.data.message.text}`);
    return {
      content: [
        {
          type: 'text',
          text: `Bot response: ${response.data.message.text}`,
        },
      ],
    };
  }

  private async handleGetHistory() {
    console.error('Fetching chat history');
    const response = await axios.get<{ messages: Message[] }>(`${API_BASE_URL}/chat/history`);

    const history = response.data.messages
      .map((msg: Message) => `${msg.isUser ? 'User' : 'Bot'}: ${msg.text}`)
      .join('\n');

    console.error(`Retrieved ${response.data.messages.length} messages`);
    return {
      content: [
        {
          type: 'text',
          text: `Chat History:\n${history}`,
        },
      ],
    };
  }

  private sendError(id: any, code: number, message: string) {
    const error = {
      jsonrpc: '2.0',
      id,
      error: {
        code,
        message,
      },
    };
    console.log(JSON.stringify(error));
  }

  run() {
    console.error('Chat MCP server running on stdio');
  }
}

const server = new ChatServer();
server.run();