import request from 'supertest';
import { app } from '../../src/index';

// We rely on the mock configured in setup.ts for kafka
import { producerService } from '../../src/kafka/producerService';

// Mock the producerService so we can spy on it
jest.mock('../../src/kafka/producerService', () => ({
  producerService: {
    publishEvent: jest.fn(),
  }
}));

describe('REST API Tests', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/container/select', () => {
    it('should return 202 and publish an event', async () => {
      const response = await request(app)
        .post('/api/container/select')
        .send({ containerId: 'test-container' });

      expect(response.status).toBe(202);
      expect(response.body).toHaveProperty('eventId');
      expect(response.body.message).toBe('ContainerSelected event published');

      expect(producerService.publishEvent).toHaveBeenCalledTimes(1);
      expect(producerService.publishEvent).toHaveBeenCalledWith(
        'container-events',
        expect.objectContaining({
          eventType: 'ContainerSelected',
          payload: { containerId: 'test-container' },
        })
      );
    });
  });

  describe('POST /api/container/move', () => {
    it('should return 202 and publish an event', async () => {
      const response = await request(app)
        .post('/api/container/move')
        .send({ containerId: 'test-container', previousZone: 'A1', newZone: 'B1' });

      expect(response.status).toBe(202);
      expect(producerService.publishEvent).toHaveBeenCalledWith(
        'container-events',
        expect.objectContaining({
          eventType: 'ContainerMoved',
          payload: { containerId: 'test-container', previousZone: 'A1', newZone: 'B1' },
        })
      );
    });
  });
});
