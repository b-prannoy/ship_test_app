import { v4 as uuidv4 } from 'uuid';
import { producerService } from '../../kafka/producerService';
import { EventContract } from '../../types/events';

const TOPIC = 'container-events';
const SOURCE = 'container-service';

export class ContainerService {
  public async selectContainer(containerId: string) {
    const event: EventContract = {
      eventId: uuidv4(),
      timestamp: new Date().toISOString(),
      eventType: 'ContainerSelected',
      source: SOURCE,
      payload: { containerId }
    };
    await producerService.publishEvent(TOPIC, event);
    return event;
  }

  public async moveContainer(containerId: string, previousZone: string, newZone: string) {
    const event: EventContract = {
      eventId: uuidv4(),
      timestamp: new Date().toISOString(),
      eventType: 'ContainerMoved',
      source: SOURCE,
      payload: { containerId, previousZone, newZone }
    };
    await producerService.publishEvent(TOPIC, event);
    return event;
  }

  public async updateStatus(containerId: string, status: string) {
    const event: EventContract = {
      eventId: uuidv4(),
      timestamp: new Date().toISOString(),
      eventType: 'ContainerStatusChanged',
      source: SOURCE,
      payload: { containerId, status }
    };
    await producerService.publishEvent(TOPIC, event);
    return event;
  }
}

export const containerService = new ContainerService();
