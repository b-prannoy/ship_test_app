import { Router } from 'express';
import { containerController } from './controller';
import { validateRequest } from '../../middleware/validate';
import { ContainerSelectSchema, ContainerMoveSchema, ContainerStatusSchema } from './types';

const router = Router();

router.post('/select', validateRequest(ContainerSelectSchema), containerController.selectContainer);
router.post('/move', validateRequest(ContainerMoveSchema), containerController.moveContainer);
router.post('/status', validateRequest(ContainerStatusSchema), containerController.updateStatus);

export default router;
