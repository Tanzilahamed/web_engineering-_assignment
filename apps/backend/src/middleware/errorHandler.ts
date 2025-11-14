import { Request, Response, NextFunction } from 'express';

import { AppError } from '../types';
import { logger } from '../utils';

export interface ErrorResponse {
  status: 'error';
  statusCode: number;
  message: string;
  stack?: string;
  timestamp: string;
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  const isDevelopment = process.env.NODE_ENV === 'development';

  if (err instanceof AppError) {
    logger.error(
      {
        statusCode: err.statusCode,
        message: err.message,
        isOperational: err.isOperational,
      },
      'Operational error occurred'
    );

    const response: ErrorResponse = {
      status: 'error',
      statusCode: err.statusCode,
      message: err.message,
      timestamp: new Date().toISOString(),
    };

    if (isDevelopment && err.stack) {
      response.stack = err.stack;
    }

    res.status(err.statusCode).json(response);
    return;
  }

  logger.error(
    {
      message: err.message,
      stack: err.stack,
    },
    'Unexpected error occurred'
  );

  const response: ErrorResponse = {
    status: 'error',
    statusCode: 500,
    message: isDevelopment ? err.message : 'Internal server error',
    timestamp: new Date().toISOString(),
  };

  if (isDevelopment && err.stack) {
    response.stack = err.stack;
  }

  res.status(500).json(response);
}

export function notFoundHandler(
  req: Request,
  res: Response,
  _next: NextFunction
): void {
  const response: ErrorResponse = {
    status: 'error',
    statusCode: 404,
    message: `Route ${req.method} ${req.url} not found`,
    timestamp: new Date().toISOString(),
  };

  res.status(404).json(response);
}
