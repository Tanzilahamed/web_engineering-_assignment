import { Router } from 'express';

import { HealthController } from './health.controller';

const router = Router();

router.get('/', (req, res) => HealthController.check(req, res));

export { router as healthRouter };
