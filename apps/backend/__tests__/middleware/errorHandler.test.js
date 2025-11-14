"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const errorHandler_1 = require("../../src/middleware/errorHandler");
const errors_1 = require("../../src/types/errors");
describe('Error Handler Middleware', () => {
    let mockRequest;
    let mockResponse;
    let mockNext;
    let jsonMock;
    let statusMock;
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
            const error = new errors_1.AppError(400, 'Bad Request');
            (0, errorHandler_1.errorHandler)(error, mockRequest, mockResponse, mockNext);
            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
                status: 'error',
                statusCode: 400,
                message: 'Bad Request',
                timestamp: expect.any(String),
            }));
        });
        it('should handle ValidationError with 400 status', () => {
            const error = new errors_1.ValidationError('Invalid input');
            (0, errorHandler_1.errorHandler)(error, mockRequest, mockResponse, mockNext);
            expect(mockResponse.status).toHaveBeenCalledWith(400);
            expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
                status: 'error',
                statusCode: 400,
                message: 'Invalid input',
            }));
        });
        it('should handle NotFoundError with 404 status', () => {
            const error = new errors_1.NotFoundError('Resource not found');
            (0, errorHandler_1.errorHandler)(error, mockRequest, mockResponse, mockNext);
            expect(mockResponse.status).toHaveBeenCalledWith(404);
            expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
                status: 'error',
                statusCode: 404,
                message: 'Resource not found',
            }));
        });
        it('should handle UnauthorizedError with 401 status', () => {
            const error = new errors_1.UnauthorizedError('Unauthorized access');
            (0, errorHandler_1.errorHandler)(error, mockRequest, mockResponse, mockNext);
            expect(mockResponse.status).toHaveBeenCalledWith(401);
            expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
                status: 'error',
                statusCode: 401,
                message: 'Unauthorized access',
            }));
        });
        it('should handle generic Error with 500 status', () => {
            const error = new Error('Something went wrong');
            (0, errorHandler_1.errorHandler)(error, mockRequest, mockResponse, mockNext);
            expect(mockResponse.status).toHaveBeenCalledWith(500);
            expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
                status: 'error',
                statusCode: 500,
            }));
        });
        it('should include stack trace in development mode for AppError', () => {
            const originalEnv = process.env.NODE_ENV;
            process.env.NODE_ENV = 'development';
            const error = new errors_1.AppError(400, 'Test error');
            (0, errorHandler_1.errorHandler)(error, mockRequest, mockResponse, mockNext);
            const response = jsonMock.mock.calls[0]?.[0];
            expect(response.stack).toBeDefined();
            process.env.NODE_ENV = originalEnv;
        });
        it('should not include stack trace in production mode', () => {
            const originalEnv = process.env.NODE_ENV;
            process.env.NODE_ENV = 'production';
            const error = new errors_1.AppError(400, 'Test error');
            (0, errorHandler_1.errorHandler)(error, mockRequest, mockResponse, mockNext);
            const response = jsonMock.mock.calls[0]?.[0];
            expect(response.stack).toBeUndefined();
            process.env.NODE_ENV = originalEnv;
        });
        it('should return generic message in production for non-AppError', () => {
            const originalEnv = process.env.NODE_ENV;
            process.env.NODE_ENV = 'production';
            const error = new Error('Sensitive error message');
            (0, errorHandler_1.errorHandler)(error, mockRequest, mockResponse, mockNext);
            expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
                message: 'Internal server error',
            }));
            process.env.NODE_ENV = originalEnv;
        });
        it('should include timestamp in error response', () => {
            const error = new errors_1.AppError(400, 'Test error');
            const beforeTime = new Date().toISOString();
            (0, errorHandler_1.errorHandler)(error, mockRequest, mockResponse, mockNext);
            const response = jsonMock.mock.calls[0]?.[0];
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
            (0, errorHandler_1.notFoundHandler)(mockRequest, mockResponse, mockNext);
            expect(mockResponse.status).toHaveBeenCalledWith(404);
            expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
                status: 'error',
                statusCode: 404,
                message: 'Route POST /api/users not found',
                timestamp: expect.any(String),
            }));
        });
        it('should handle different HTTP methods', () => {
            const methods = ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'];
            methods.forEach((method) => {
                jest.clearAllMocks();
                mockRequest.method = method;
                mockRequest.url = '/test-url';
                (0, errorHandler_1.notFoundHandler)(mockRequest, mockResponse, mockNext);
                expect(mockResponse.json).toHaveBeenCalledWith(expect.objectContaining({
                    message: `Route ${method} /test-url not found`,
                }));
            });
        });
    });
});
//# sourceMappingURL=errorHandler.test.js.map