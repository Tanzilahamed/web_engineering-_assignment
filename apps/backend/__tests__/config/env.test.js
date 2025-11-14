"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const env_1 = require("../../src/config/env");
describe('Config Loader', () => {
    const originalEnv = process.env;
    beforeEach(() => {
        jest.resetModules();
        process.env = { ...originalEnv };
    });
    afterAll(() => {
        process.env = originalEnv;
    });
    describe('loadConfig', () => {
        it('should load config with default values when no env vars are set', () => {
            process.env = {};
            const config = (0, env_1.loadConfig)();
            expect(config.NODE_ENV).toBe('development');
            expect(config.PORT).toBe(3000);
            expect(config.HOST).toBe('0.0.0.0');
            expect(config.LOG_LEVEL).toBe('info');
            expect(config.CORS_ORIGIN).toBe('*');
            expect(config.API_VERSION).toBe('1.0.0');
            expect(config.BUILD_TIME).toBeDefined();
        });
        it('should load config with custom values when env vars are set', () => {
            process.env.NODE_ENV = 'production';
            process.env.PORT = '8080';
            process.env.HOST = 'localhost';
            process.env.LOG_LEVEL = 'debug';
            process.env.CORS_ORIGIN = 'https://example.com';
            process.env.API_VERSION = '2.0.0';
            process.env.BUILD_TIME = '2023-01-01T00:00:00.000Z';
            const config = (0, env_1.loadConfig)();
            expect(config.NODE_ENV).toBe('production');
            expect(config.PORT).toBe(8080);
            expect(config.HOST).toBe('localhost');
            expect(config.LOG_LEVEL).toBe('debug');
            expect(config.CORS_ORIGIN).toBe('https://example.com');
            expect(config.API_VERSION).toBe('2.0.0');
            expect(config.BUILD_TIME).toBe('2023-01-01T00:00:00.000Z');
        });
        it('should transform PORT string to number', () => {
            process.env.PORT = '4000';
            const config = (0, env_1.loadConfig)();
            expect(config.PORT).toBe(4000);
            expect(typeof config.PORT).toBe('number');
        });
        it('should throw error for invalid NODE_ENV', () => {
            process.env.NODE_ENV = 'invalid';
            expect(() => (0, env_1.loadConfig)()).toThrow('Environment validation failed');
        });
        it('should throw error for invalid LOG_LEVEL', () => {
            process.env.LOG_LEVEL = 'invalid';
            expect(() => (0, env_1.loadConfig)()).toThrow('Environment validation failed');
        });
        it('should accept all valid NODE_ENV values', () => {
            const validEnvs = ['development', 'production', 'test'];
            validEnvs.forEach((env) => {
                process.env.NODE_ENV = env;
                const config = (0, env_1.loadConfig)();
                expect(config.NODE_ENV).toBe(env);
            });
        });
        it('should accept all valid LOG_LEVEL values', () => {
            const validLevels = ['fatal', 'error', 'warn', 'info', 'debug', 'trace'];
            validLevels.forEach((level) => {
                process.env.LOG_LEVEL = level;
                const config = (0, env_1.loadConfig)();
                expect(config.LOG_LEVEL).toBe(level);
            });
        });
    });
});
//# sourceMappingURL=env.test.js.map