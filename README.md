# Mini Chat Fullstack

A fullstack chatbot application with keyword-based responses, built with TypeScript, Node.js, React, and MCP server.

## Architecture

This project follows Clean Architecture principles with the following structure:

- **Shared**: Common types and interfaces
- **Backend**: Node.js/Express API with Clean Architecture (Entities, Use Cases, Controllers, Infrastructure)
- **Frontend**: React application with hooks and Chakra UI
- **MCP Server**: Model Context Protocol server for AI integration

## Features

- Keyword-based chatbot responses
- Message history persistence with SQLite
- Real-time chat interface
- Error handling and loading states
- MCP server for AI tool integration
- Clean code with SOLID principles
- Comprehensive tests

## 📊 Presentation & Documentation

Access the interactive presentation to see the project walkthrough:

### **Presentation HTML**

Open the presentation directly in your browser:

- **File Path**: [PRESENTATION.html](PRESENTATION.html)
- **Direct URL**: `file:///C:\Users\d.boussandel\c4-sf-2026-03-12-mini-chat-dhia\PRESENTATION.html`
- **Or simply double-click** `PRESENTATION.html` in the project root

**15 Interactive Slides covering:**

- Project overview & architecture
- Technology stack (React, Node.js, TypeScript, SQLite)
- Step-by-step setup instructions
- Chat interface walkthrough
- Testing scenarios & examples
- Database verification guide
- Clean Architecture & SOLID principles
- Troubleshooting tips

**Navigation:**

- Use **← Previous / Next →** buttons
- Or press **Arrow keys** on keyboard

### **Demo Guide**

For a detailed step-by-step walkthrough with expected outputs:

- See [PROJECT_DEMO_GUIDE.md](PROJECT_DEMO_GUIDE.md)

## Setup

1. Install dependencies:

   ```bash
   npm run install:all
   ```

2. Set up the database:

   ```bash
   cd packages/backend
   npm run db:migrate
   npm run db:generate
   npm run db:seed
   ```

3. Build all packages:

   ```bash
   npm run build
   ```

4. Start the services:
   ```bash
   npm run dev
   ```

The backend will run on http://localhost:3002, frontend on http://localhost:3000.

## API Endpoints

- `POST /api/chat/send` - Send a message
- `GET /api/chat/history` - Get message history

## MCP Server

The MCP (Model Context Protocol) server provides AI tools for interacting with the chatbot:

- **send_chat_message**: Send a message and get bot response
- **get_chat_history**: Retrieve conversation history

The server communicates via stdio using JSON-RPC protocol, making it compatible with MCP clients.

## Testing

Run tests for all packages:

```bash
npm run test
```
