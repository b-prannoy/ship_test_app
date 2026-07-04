import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { vehicleService } from './service';

export class VehicleController {
  public assignVehicle = asyncHandler(async (req: Request, res: Response) => {
    const { vehicleId, operator, location } = req.body;
    const event = await vehicleService.assignVehicle(vehicleId, operator, location);
    res.status(202).json({ message: 'VehicleAssigned event published', eventId: event.eventId });
  });

  public releaseVehicle = asyncHandler(async (req: Request, res: Response) => {
    const { vehicleId } = req.body;
    const event = await vehicleService.releaseVehicle(vehicleId);
    res.status(202).json({ message: 'VehicleReleased event published', eventId: event.eventId });
  });

  public updateStatus = asyncHandler(async (req: Request, res: Response) => {
    const { vehicleId, status } = req.body;
    const event = await vehicleService.updateStatus(vehicleId, status);
    res.status(202).json({ message: 'VehicleStatusChanged event published', eventId: event.eventId });
  });
}

export const vehicleController = new VehicleController();
