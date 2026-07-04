import { Router } from 'express';
import { vehicleController } from './controller';
import { validateRequest } from '../../middleware/validate';
import { VehicleAssignSchema, VehicleReleaseSchema, VehicleStatusSchema } from './types';

const router = Router();

router.post('/assign', validateRequest(VehicleAssignSchema), vehicleController.assignVehicle);
router.post('/release', validateRequest(VehicleReleaseSchema), vehicleController.releaseVehicle);
router.post('/status', validateRequest(VehicleStatusSchema), vehicleController.updateStatus);

export default router;
