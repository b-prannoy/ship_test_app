import { producer } from '../config/kafka';
import { logger } from '../config/logger';
import { EventContract } from '../types/events';

class ProducerService {
  /**
   * Publishes an event to the specified Kafka topic.
   * Ensures the event conforms to the EventContract schema.
   */
  public async publishEvent<T>(topic: string, event: EventContract<T>): Promise<void> {
    try {
      await producer.send({
        topic,
        messages: [
          {
            key: event.eventId, // Using eventId as key helps in partitioning if needed
            value: JSON.stringify(event),
          },
        ],
      });
      
      logger.info(
        { 
          topic, 
          eventId: event.eventId,
          eventType: event.eventType 
        }, 
        'Successfully published Kafka event'
      );
    } catch (error) {
      logger.error(
        { 
          err: error, 
          topic, 
          eventId: event.eventId 
        }, 
        'Failed to publish Kafka event'
      );
      throw new Error(`Kafka publish failed for topic ${topic}`);
    }
  }
}

export const producerService = new ProducerService();
