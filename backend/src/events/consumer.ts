import { consumer } from '../config/kafka';
import { getIO } from '../socket';
import { logger } from '../config/logger';

const TOPICS = ['container-events', 'vehicle-events', 'cargo-events'];

export const setupKafkaConsumer = async () => {
  try {
    for (const topic of TOPICS) {
      await consumer.subscribe({ topic, fromBeginning: false });
    }
    logger.info('Kafka Consumer subscribed to topics');

    await consumer.run({
      eachMessage: async ({ topic, message }) => {
        if (!message.value) return;

        const eventData = JSON.parse(message.value.toString());
        logger.info({ eventId: eventData.eventId, topic }, 'Broadcasting Kafka event');
        
        // Broadcast event to all connected socket clients
        const io = getIO();
        io.emit('kafka-event', eventData);
      },
    });
  } catch (error) {
    logger.error({ err: error }, 'Error setting up Kafka Consumer');
  }
};
