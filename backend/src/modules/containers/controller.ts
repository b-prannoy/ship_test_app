import { Request, Response } from 'express';
import asyncHandler from 'express-async-handler';
import { containerService } from './service';

export class ContainerController {
  public selectContainer = asyncHandler(async (req: Request, res: Response) => {
    const { containerId } = req.body;
    const event = await containerService.selectContainer(containerId);
    res.status(202).json({ message: 'ContainerSelected event published', eventId: event.eventId });
  });

  public moveContainer = asyncHandler(async (req: Request, res: Response) => {
    const { containerId, previousZone, newZone } = req.body;
    const event = await containerService.moveContainer(containerId, previousZone, newZone);
    res.status(202).json({ message: 'ContainerMoved event published', eventId: event.eventId });
  });

  public updateStatus = asyncHandler(async (req: Request, res: Response) => {
    const { containerId, status } = req.body;
    const event = await containerService.updateStatus(containerId, status);
    res.status(202).json({ message: 'ContainerStatusChanged event published', eventId: event.eventId });
  });
}

export const containerController = new ContainerController();
