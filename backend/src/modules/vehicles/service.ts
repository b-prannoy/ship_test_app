import { v4 as uuidv4 } from 'uuid';
import { producerService } from '../../kafka/producerService';
import { EventContract } from '../../types/events';

const TOPIC = 'vehicle-events';
const SOURCE = 'vehicle-service';

export class VehicleService {
  public async assignVehicle(vehicleId: string, operator: string, location: string) {
    const event: EventContract = {
      eventId: uuidv4(),
      timestamp: new Date().toISOString(),
      eventType: 'VehicleAssigned',
      source: SOURCE,
      payload: { vehicleId, operator, location }
    };
    await producerService.publishEvent(TOPIC, event);
    return event;
  }

  public async releaseVehicle(vehicleId: string) {
    const event: EventContract = {
      eventId: uuidv4(),
      timestamp: new Date().toISOString(),
      eventType: 'VehicleReleased',
      source: SOURCE,
      payload: { vehicleId }
    };
    await producerService.publishEvent(TOPIC, event);
    return event;
  }

  public async updateStatus(vehicleId: string, status: string) {
    const event: EventContract = {
      eventId: uuidv4(),
      timestamp: new Date().toISOString(),
      eventType: 'VehicleStatusChanged',
      source: SOURCE,
      payload: { vehicleId, status }
    };
    await producerService.publishEvent(TOPIC, event);
    return event;
  }
}

export const vehicleService = new VehicleService();
