import { v4 as uuidv4 } from 'uuid';
import { producerService } from '../../kafka/producerService';
import { EventContract } from '../../types/events';

const TOPIC = 'cargo-events';
const SOURCE = 'cargo-service';

export class CargoService {
  public async addCargo(cargoId: string, storageArea: string, weight: number, description: string) {
    const event: EventContract = {
      eventId: uuidv4(),
      timestamp: new Date().toISOString(),
      eventType: 'CargoArrived',
      source: SOURCE,
      payload: { cargoId, storageArea, weight, description }
    };
    await producerService.publishEvent(TOPIC, event);
    return event;
  }

  public async removeCargo(cargoId: string) {
    const event: EventContract = {
      eventId: uuidv4(),
      timestamp: new Date().toISOString(),
      eventType: 'CargoRemoved',
      source: SOURCE,
      payload: { cargoId }
    };
    await producerService.publishEvent(TOPIC, event);
    return event;
  }

  public async updateCargo(cargoId: string, storageArea?: string, weight?: number, description?: string) {
    const event: EventContract = {
      eventId: uuidv4(),
      timestamp: new Date().toISOString(),
      eventType: 'CargoUpdated',
      source: SOURCE,
      payload: { cargoId, storageArea, weight, description }
    };
    await producerService.publishEvent(TOPIC, event);
    return event;
  }
}

export const cargoService = new CargoService();
