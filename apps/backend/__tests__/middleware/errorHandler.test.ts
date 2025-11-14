import { Request, Response, NextFunction } from 'express';

import {
  errorHandler,
  notFoundHandler,
  ErrorResponse,
} from '../../src/middleware/errorHandler';
import {
  AppError,
  ValidationError,
  NotFoundError,
  UnauthorizedError,
} from '../../src/types/errors';

describe('Error Handler Middleware', () => {
  let mockRequest: Partial<Request>;
  let mockResponse: Partial<Response>;
  let mockNext: NextFunction;
  let jsonMock: jest.Mock;
  let statusMock: jest.Mock;

  beforeEach(() => {
    mockRequest = {
      method: 'GET',
      url: '/test',
    };

    jsonMock = jest.fn().mockReturnThis();
    statusMock = jest.fn().mockReturnThis();

    mockResponse = {
      status: statusMock,
      json: jsonMock,
    };

    mockNext = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('errorHandler', () => {
    it('should handle AppError with correct status code and message', () => {
      const error = new AppError(400, 'Bad Request');

      errorHandler(
        error,
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'error',
          statusCode: 400,
          message: 'Bad Request',
          timestamp: expect.any(String) as string,
        })
      );
    });

    it('should handle ValidationError with 400 status', () => {
      const error = new ValidationError('Invalid input');

      errorHandler(
        error,
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(400);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'error',
          statusCode: 400,
          message: 'Invalid input',
        })
      );
    });

    it('should handle NotFoundError with 404 status', () => {
      const error = new NotFoundError('Resource not found');

      errorHandler(
        error,
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'error',
          statusCode: 404,
          message: 'Resource not found',
        })
      );
    });

    it('should handle UnauthorizedError with 401 status', () => {
      const error = new UnauthorizedError('Unauthorized access');

      errorHandler(
        error,
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(401);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'error',
          statusCode: 401,
          message: 'Unauthorized access',
        })
      );
    });

    it('should handle generic Error with 500 status', () => {
      const error = new Error('Something went wrong');

      errorHandler(
        error,
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(500);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'error',
          statusCode: 500,
        })
      );
    });

    it('should include stack trace in development mode for AppError', () => {
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'development';

      const error = new AppError(400, 'Test error');

      errorHandler(
        error,
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      const response = jsonMock.mock.calls[0]?.[0] as ErrorResponse;
      expect(response.stack).toBeDefined();

      process.env.NODE_ENV = originalEnv;
    });

    it('should not include stack trace in production mode', () => {
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'production';

      const error = new AppError(400, 'Test error');

      errorHandler(
        error,
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      const response = jsonMock.mock.calls[0]?.[0] as ErrorResponse;
      expect(response.stack).toBeUndefined();

      process.env.NODE_ENV = originalEnv;
    });

    it('should return generic message in production for non-AppError', () => {
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'production';

      const error = new Error('Sensitive error message');

      errorHandler(
        error,
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          message: 'Internal server error',
        })
      );

      process.env.NODE_ENV = originalEnv;
    });

    it('should include timestamp in error response', () => {
      const error = new AppError(400, 'Test error');
      const beforeTime = new Date().toISOString();

      errorHandler(
        error,
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
      const response = jsonMock.mock.calls[0]?.[0] as ErrorResponse;
      const afterTime = new Date().toISOString();

      expect(response.timestamp).toBeDefined();
      expect(response.timestamp >= beforeTime).toBe(true);
      expect(response.timestamp <= afterTime).toBe(true);
    });
  });

  describe('notFoundHandler', () => {
    it('should return 404 with correct message', () => {
      mockRequest.method = 'POST';
      mockRequest.url = '/api/users';

      notFoundHandler(
        mockRequest as Request,
        mockResponse as Response,
        mockNext
      );

      expect(mockResponse.status).toHaveBeenCalledWith(404);
      expect(mockResponse.json).toHaveBeenCalledWith(
        expect.objectContaining({
          status: 'error',
          statusCode: 404,
          message: 'Route POST /api/users not found',
          timestamp: expect.any(String) as string,
        })
      );
    });

    it('should handle different HTTP methods', () => {
      const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];

      methods.forEach((method) => {
        jest.clearAllMocks();
        mockRequest.method = method;
        mockRequest.url = '/test-url';

        notFoundHandler(
          mockRequest as Request,
          mockResponse as Response,
          mockNext
        );

        expect(mockResponse.json).toHaveBeenCalledWith(
          expect.objectContaining({
            message: `Route ${method} /test-url not found`,
          })
        );
      });
    });
  });
});
