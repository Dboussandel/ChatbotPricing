# Backend Unit Tests

This directory contains comprehensive unit tests for the Mini Chat backend using Jest and ts-jest.

## 📋 Test Coverage

### Use Cases

- **ProcessMessageUseCase** (`src/use-cases/ProcessMessageUseCase.test.ts`)
  - Matches keywords correctly
  - Returns bot responses for matching keywords
  - Returns fallback response for unknown keywords
  - Handles message trimming and lowercasing

- **GetMessageHistoryUseCase** (`src/use-cases/GetMessageHistoryUseCase.test.ts`)
  - Retrieves empty message list
  - Returns all messages in order
  - Preserves message timestamps
  - Handles database errors

### Controllers

- **ChatController** (`src/controllers/ChatController.test.ts`)
  - Sends valid messages and gets bot responses
  - Rejects empty/whitespace messages
  - Validates required fields
  - Handles use case errors gracefully
  - Returns message history
  - HTTP status codes (200, 400, 500)

### Repositories

- **MessageRepository** (`src/infrastructure/repositories/MessageRepository.test.ts`)
  - Saves user messages
  - Saves bot messages
  - Retrieves all messages in chronological order
  - Preserves message text and timestamps
  - Handles database errors

- **KeywordResponseRepository** (`src/infrastructure/repositories/KeywordResponseRepository.test.ts`)
  - Matches keywords in responses
  - Returns null for non-matching keywords
  - Handles case-insensitive matching
  - Returns first matching response
  - Handles empty keywords

## 🚀 Running Tests

### Run all tests

```bash
npm test
```

### Run tests in watch mode (auto-rerun on file changes)

```bash
npm test -- --watch
```

### Run tests with coverage report

```bash
npm test -- --coverage
```

### Run specific test file

```bash
npm test -- ProcessMessageUseCase.test.ts
```

### Run tests matching a pattern

```bash
npm test -- --testNamePattern="should save user message"
```

## 📊 Test Statistics

- **Total Tests**: 20+
- **Test Categories**: 5 (Use Cases, Controllers, Repositories)
- **Coverage Areas**:
  - Happy path (valid inputs)
  - Edge cases (empty, whitespace)
  - Error handling (database errors, validation)
  - Data integrity (timestamps, special characters)

## 🏗️ Test Structure

Each test file follows this pattern:

```typescript
describe('ComponentName', () => {
  let component: ComponentType;
  let mockDependency: jest.Mocked<DependencyType>;

  beforeEach(() => {
    // Setup mocks and component instance
  });

  describe('method', () => {
    it('should do something', async () => {
      // Arrange
      const input = ...;
      mock.fn.mockResolvedValue(...);

      // Act
      const result = await component.method(input);

      // Assert
      expect(result).toEqual(...);
    });
  });
});
```

## 🔄 Mocking Strategy

- **Repositories**: Mocked using `jest.fn()` for isolated unit testing
- **Dependencies**: Injected via constructor
- **Prisma Client**: Fully mocked to avoid database dependencies
- **Express Objects**: Partial mocks for Request/Response

## 📈 Coverage Goals

- **Statements**: > 80%
- **Branches**: > 75%
- **Functions**: > 85%
- **Lines**: > 80%

## ✅ Best Practices

1. ✅ Tests are isolated and independent
2. ✅ Each test tests one behavior
3. ✅ Mocks are reset before each test
4. ✅ Error cases are tested
5. ✅ No database dependencies
6. ✅ Clear test descriptions
7. ✅ Arrange-Act-Assert pattern used

## 🐛 Debugging Tests

### Run a single test

```bash
npm test -- --testNamePattern="specific test name"
```

### Enable debug output

```bash
npm test -- --verbose
```

### Run with node debugger

```bash
node --inspect-brk node_modules/.bin/jest --runInBand
```

## 📚 Resources

- [Jest Documentation](https://jestjs.io/)
- [ts-jest](https://kulshekhar.github.io/ts-jest/)
- [Testing Best Practices](https://github.com/goldbergyoni/javascript-testing-best-practices)

## 🔗 Related

- Backend source: `src/`
- Configuration: `jest.config.js`
- Package info: `package.json`
