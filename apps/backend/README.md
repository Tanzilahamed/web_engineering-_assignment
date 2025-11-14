# Backend API

TypeScript-based Express API with production-ready architecture.

## Features

- **TypeScript**: Full type safety and modern JavaScript features
- **Express**: Fast, unopinionated web framework
- **Modular Architecture**: Organized by feature modules
- **Configuration**: Environment validation with Zod
- **Logging**: Structured logging with Pino
- **Security**: Helmet, CORS, and compression middleware
- **Error Handling**: Centralized error handling with typed error classes
- **Testing**: Jest setup with unit tests
- **Code Quality**: ESLint and Prettier configured

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
npm install
```

### Configuration

Copy `.env.example` to `.env` and configure as needed:

```bash
cp .env.example .env
```

### Development

Run the development server with hot reload:

```bash
npm run dev
```

### Building

Build the TypeScript code:

```bash
npm run build
```

### Production

Start the production server:

```bash
npm run build
npm start
```

## Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Run tests with coverage report
- `npm run lint` - Lint code
- `npm run lint:fix` - Lint and fix code
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run typecheck` - Type check without emitting files

## Project Structure

```
apps/backend/
├── src/
│   ├── config/          # Configuration and environment variables
│   ├── middleware/      # Express middleware
│   ├── modules/         # Feature modules
│   │   └── health/      # Health check module
│   ├── types/           # TypeScript types and error classes
│   ├── utils/           # Utility functions
│   ├── app.ts           # Express app setup
│   ├── server.ts        # Server startup and shutdown
│   └── index.ts         # Entry point
├── __tests__/           # Test files
├── dist/                # Compiled JavaScript (generated)
└── coverage/            # Test coverage reports (generated)
```

## API Endpoints

### Health Check

- `GET /health` - Returns service health status and build information

## Testing

Run the test suite:

```bash
npm test
```

Run tests with coverage:

```bash
npm run test:coverage
```

## Code Quality

Lint the code:

```bash
npm run lint
```

Format the code:

```bash
npm run format
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `development` |
| `PORT` | Server port | `3000` |
| `HOST` | Server host | `0.0.0.0` |
| `LOG_LEVEL` | Logging level | `info` |
| `CORS_ORIGIN` | CORS allowed origin | `*` |
| `API_VERSION` | API version | `1.0.0` |
| `BUILD_TIME` | Build timestamp | Current time |

## License

ISC
