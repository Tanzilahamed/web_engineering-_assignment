import { Server } from 'http';

import { createApp } from './app';
import { env } from './config';
import { logger } from './utils';

let server: Server | null = null;

export function startServer(): Server {
  const app = createApp();

  server = app.listen(env.PORT, env.HOST, () => {
    logger.info(
      {
        host: env.HOST,
        port: env.PORT,
        environment: env.NODE_ENV,
        version: env.API_VERSION,
      },
      `Server started successfully`
    );
  });

  return server;
}

export function stopServer(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!server) {
      resolve();
      return;
    }

    server.close((err) => {
      if (err) {
        logger.error({ error: err }, 'Error stopping server');
        reject(err);
        return;
      }
      logger.info('Server stopped successfully');
      resolve();
    });
  });
}

process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  void stopServer().then(() => {
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully');
  void stopServer().then(() => {
    process.exit(0);
  });
});

process.on('unhandledRejection', (reason: Error) => {
  logger.error({ error: reason }, 'Unhandled Promise Rejection');
  throw reason;
});

process.on('uncaughtException', (error: Error) => {
  logger.error({ error }, 'Uncaught Exception');
  process.exit(1);
});
