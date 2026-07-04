import { Router } from 'express';
import { cargoController } from './controller';
import { validateRequest } from '../../middleware/validate';
import { CargoAddSchema, CargoRemoveSchema, CargoUpdateSchema } from './types';

const router = Router();

router.post('/add', validateRequest(CargoAddSchema), cargoController.addCargo);
router.post('/remove', validateRequest(CargoRemoveSchema), cargoController.removeCargo);
router.post('/update', validateRequest(CargoUpdateSchema), cargoController.updateCargo);

export default router;
