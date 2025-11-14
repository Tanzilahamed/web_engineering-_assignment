import { Request, Response } from 'express';

import { env } from '../../config';

export interface HealthResponse {
  status: 'ok';
  timestamp: string;
  uptime: number;
  environment: string;
  version: string;
  buildTime: string;
}

export class HealthController {
  static check(_req: Request, res: Response): void {
    const response: HealthResponse = {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: env.NODE_ENV,
      version: env.API_VERSION,
      buildTime: env.BUILD_TIME,
    };

    res.status(200).json(response);
  }
}
