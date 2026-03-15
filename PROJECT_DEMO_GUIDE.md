# 🤖 Mini Chat Fullstack - Complete Demo Guide

**Version: 1.0** | **Date: March 15, 2026**

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Setup Instructions](#setup-instructions)
3. [Running the Application](#running-the-application)
4. [Testing the Application](#testing-the-application)
5. [Database Verification](#database-verification)
6. [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

### What is this project?

**Mini Chat Fullstack** is a keyword-based support chatbot MVP demonstrating:

- ✅ Clean Architecture principles
- ✅ SOLID design patterns
- ✅ Full-stack development (TypeScript, Node.js, React)
- ✅ Real-time chat interface
- ✅ Database persistence with SQLite
- ✅ MCP Server integration
- ✅ Centralized configuration management

### Technology Stack

| Layer        | Technology                      |
| ------------ | ------------------------------- |
| **Frontend** | React 18, Chakra UI, TypeScript |
| **Backend**  | Node.js, Express.js, TypeScript |
| **Database** | SQLite with Prisma ORM          |
| **Config**   | Centralized TypeScript config   |
| **MCP**      | Custom JSON-RPC over stdio      |
| **Runtime**  | npm workspaces monorepo         |

### Project Structure

```
mini-chat-fullstack/
├── packages/
│   ├── shared/         → Shared types & config
│   ├── backend/        → Express API + business logic
│   ├── frontend/       → React chat interface
│   └── mcp-server/     → AI integration server
├── Instruction.md      → Requirements
├── README.md          → Setup guide
└── PROJECT_DEMO_GUIDE.md  → This file
```

---

## 🔧 Setup Instructions

### **STEP 1: Prerequisites Check**

Verify you have:

- ✅ Node.js v16+ installed
- ✅ npm installed
- ✅ Git installed
- ✅ VS Code (optional but recommended)

```bash
# Check Node version (should be v16+)
node --version

# Check npm version (should be v7+)
npm --version
```

**Screenshot:** Open PowerShell/Terminal and run the commands above

---

### **STEP 2: Navigate to Project**

```bash
cd c:\Users\d.boussandel\c4-sf-2026-03-12-mini-chat-dhia
```

**Screenshot:** Show the terminal with the project path

---

### **STEP 3: Install All Dependencies**

```bash
npm run install:all
```

⏱️ **Estimated Time:** 2-3 minutes

**What's happening:**

- Installing backend dependencies
- Installing frontend dependencies
- Installing MCP server dependencies
- Installing shared package

**Screenshot:** Show terminal with successful installation (look for "added X packages")

---

### **STEP 4: Setup Database**

```bash
cd packages/backend
npm run db:migrate
npm run db:generate
npm run db:seed
```

⏱️ **Estimated Time:** 1 minute

**What happens in each command:**

| Command       | Action                           |
| ------------- | -------------------------------- |
| `db:migrate`  | Creates SQLite database schema   |
| `db:generate` | Generates Prisma Client          |
| `db:seed`     | Inserts 4 keyword-response pairs |

**Screenshot:** Show successful database setup with "Seeded keyword responses" message

---

### **STEP 5: Return to Root & Build**

```bash
cd ../..
npm run build
```

⏱️ **Estimated Time:** 30-45 seconds

**Screenshot:** Show "Compiled successfully!" messages from all packages

---

## 🚀 Running the Application

### **START ALL SERVICES**

```bash
npm run dev
```

⏱️ **Expected Time:** 10-15 seconds startup

**What to expect in the terminal:**

```
[0] [Backend] Server running on port 3002
[1] Compiled successfully!
[1] You can now view @mini-chat/frontend in the browser.
[1]   Local: http://localhost:3000
[2] Chat MCP server running on stdio
```

**Screenshot:** Show all three services running with the above output

---

### **ACCESSING THE APPLICATION**

**Frontend:** Open browser to `http://localhost:3000`

**Screenshot:** Show the chat interface with:

- Empty message history area
- Input field at bottom
- Send button
- Clean Chakra UI styling (blue/gray buttons)

---

## 🧪 Testing the Application

### **TEST 1: Send Message with Keyword Match**

**Action:** Type `hello` in the input field

**Expected Result:**

1. User message "hello" appears in chat (blue bubble, right side)
2. Bot response appears: _"Hello! How can I assist you today?"_ (gray bubble, left side)
3. Timestamp shown for each message

**Screenshot:** Show chat window with user "hello" and bot response

---

### **TEST 2: Test Different Keyword**

**Action:** Type `what are the features?`

**Expected Result:**

1. User message appears (blue)
2. Bot responds: _"We offer various features including cloud storage, real-time sync, and 24/7 support"_ (gray)

**Screenshot:** Show the conversation growing with multiple exchanges

---

### **TEST 3: Test Unknown Keyword**

**Action:** Type `random text that doesn't match`

**Expected Result:**

1. User message appears
2. Bot responds: _"I'm sorry, I don't understand that. Can you please rephrase?"_

**Screenshot:** Show fallback response handling

---

### **TEST 4: Multiple Keyword Test**

Try these phrases:

| Input                | Expected Response                          |
| -------------------- | ------------------------------------------ |
| `hi`                 | "Hello! How can I assist you today?"       |
| `pricing`            | "Our pricing starts at $9.99/month"        |
| `I need help`        | "I'm here to help. What can I do for you?" |
| `services available` | "We offer various features..."             |

**Screenshot:** Show a conversation with 4-5 exchanges

---

### **TEST 5: Error Handling**

**Action:** Leave input empty and click Send

**Expected Result:**

- Input field validation
- No message sent
- No error message (silent validation)

**Screenshot:** Show input field remains focused

---

### **TEST 6: Loading States**

**Action:** Send a message quickly

**Expected Result:**

- Send button briefly shows loading state (disabled)
- Loading indicator appears
- Response loads within 1 second

**Screenshot:** Capture the loading state if possible

---

## 💾 Database Verification

### **METHOD 1: Using Prisma Studio (Recommended)**

```bash
cd packages/backend
npx prisma studio
```

This opens **http://localhost:5555** in your browser

**What you'll see:**

- `Message` table with all messages
- `KeywordResponse` table with 4 predefined responses
- Ability to filter and search
- Real-time updates

**Screenshot:** Show Prisma Studio interface with:

- Message table showing user and bot messages
- KeywordResponse showing 4 keyword pairs

---

### **METHOD 2: Check Database File**

Location: `packages/backend/prisma/dev.db`

**Screenshot:** Show file in VS Code Explorer

---

### **METHOD 3: Command Line Query**

```bash
cd packages/backend
sqlite3 prisma/dev.db "SELECT COUNT(*) FROM Message;"
```

**Expected Output:** Number of messages sent (e.g., 8, 10, etc.)

**Screenshot:** Show terminal with count result

---

## 📊 Check Backend Logs

### **Monitoring API Calls**

The backend terminal shows all requests:

```
::1 - - [15/Mar/2026:10:30:45 +0000] "POST /api/chat/send HTTP/1.1" 200
::1 - - [15/Mar/2026:10:30:46 +0000] "GET /api/chat/history HTTP/1.1" 200
```

**Screenshots:**

- Backend terminal with successful 200 responses
- Error responses (if testing error scenarios)

---

## ✅ Verification Checklist

After running the application, verify:

- [ ] **Frontend loads** at http://localhost:3000
- [ ] **Backend responds** with messages
- [ ] **Chat interface works** - can send and receive messages
- [ ] **Database persists** data - restart app and messages still there
- [ ] **Keywords match** correctly
- [ ] **Fallback response** for unknown keywords works
- [ ] **Timestamps** show correctly
- [ ] **Error handling** works (empty message validation)
- [ ] **No console errors** in browser (F12 → Console)
- [ ] **All 3 services running** (backend, frontend, MCP)

---

## 🔧 Troubleshooting

### **Issue: Port 3000 or 3002 already in use**

```bash
# Kill all Node processes
taskkill /F /IM node.exe

# Wait 2 seconds, then restart
npm run dev
```

**Screenshot:** Show the taskkill command and ports freed

---

### **Issue: Database migration fails**

```bash
cd packages/backend
rm prisma/dev.db
npm run db:migrate
npm run db:generate
npm run db:seed
```

---

### **Issue: Prisma Client not found**

```bash
cd packages/backend
npm run db:generate
npm run build
```

---

### **Issue: Cannot connect to backend API**

1. Check backend is running (look for port 3002 in terminal)
2. Check frontend config: Open DevTools (F12 → Console)
3. Should see: `[Chat] Config loaded: { apiBaseUrl: 'http://localhost:3002/api', ... }`

---

## 📸 Screenshots Checklist

Create screenshots for:

1. ✅ Node/npm version check
2. ✅ `npm run install:all` - Complete installation
3. ✅ Database setup - "Seeded keyword responses"
4. ✅ `npm run dev` - All 3 services started
5. ✅ Chat interface loaded (http://localhost:3000)
6. ✅ Send "hello" message - Bot response
7. ✅ Send "pricing" message - Different response
8. ✅ Unknown keyword test - Fallback response
9. ✅ Message history (5+ messages)
10. ✅ Prisma Studio - Message table
11. ✅ Prisma Studio - KeywordResponse table
12. ✅ Backend terminal logs - Successful requests
13. ✅ Browser DevTools - No errors
14. ✅ File explorer - `dev.db` location

---

## 🎓 Key Learning Points

### **Clean Architecture**

- Backend separated into: Controllers → Use Cases → Repositories
- Frontend separated into: Components → Hooks → Use Cases → Repositories
- Shared types in `@mini-chat/shared`

### **SOLID Principles**

- **S**ingle Responsibility: Each class does one thing
- **O**pen/Closed: Open for extension, closed for modification
- **L**iskov Substitution: Interfaces define contracts
- **I**nterface Segregation: Specific interfaces, not monolithic
- **D**ependency Inversion: Depend on abstractions, not implementations

### **Configuration Management**

- Centralized config in `@mini-chat/shared`
- All services use same configuration
- Easy to change ports, URLs, timeouts in one place

### **Error Handling**

- CORS configured for frontend-backend communication
- Validation on both frontend and backend
- Meaningful error messages
- Fallback responses for unknown inputs

---

## 📞 Support & Questions

**For setup issues:**

- Check README.md
- Check terminal error messages
- Try `npm run dev` again after killing Node processes

**For feature questions:**

- Review Instruction.md for requirements
- Check architecture in code comments
- Review Clean Architecture patterns

---

**✨ You're all set! Enjoy your Mini Chat Application! ✨**
