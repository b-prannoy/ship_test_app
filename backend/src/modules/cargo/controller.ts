import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { cargoService } from './service';

export class CargoController {
  public addCargo = asyncHandler(async (req: Request, res: Response) => {
    const { cargoId, storageArea, weight, description } = req.body;
    const event = await cargoService.addCargo(cargoId, storageArea, weight, description);
    res.status(202).json({ message: 'CargoArrived event published', eventId: event.eventId });
  });

  public removeCargo = asyncHandler(async (req: Request, res: Response) => {
    const { cargoId } = req.body;
    const event = await cargoService.removeCargo(cargoId);
    res.status(202).json({ message: 'CargoRemoved event published', eventId: event.eventId });
  });

  public updateCargo = asyncHandler(async (req: Request, res: Response) => {
    const { cargoId, storageArea, weight, description } = req.body;
    const event = await cargoService.updateCargo(cargoId, storageArea, weight, description);
    res.status(202).json({ message: 'CargoUpdated event published', eventId: event.eventId });
  });
}

export const cargoController = new CargoController();
