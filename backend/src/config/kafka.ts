import { Kafka, Producer, Consumer, logLevel } from 'kafkajs';
import { logger } from './logger';
import dotenv from 'dotenv';

dotenv.config();

const brokers = process.env.KAFKA_BROKER ? process.env.KAFKA_BROKER.split(',') : ['localhost:9092'];

const kafka = new Kafka({
  clientId: 'backend-app',
  brokers,
  logLevel: logLevel.ERROR,
});

const producer: Producer = kafka.producer();
const consumer: Consumer = kafka.consumer({ groupId: 'backend-group' });

export const connectKafka = async () => {
  try {
    logger.info('Connecting to Kafka...');
    await producer.connect();
    logger.info('Kafka Producer connected');
    
    await consumer.connect();
    logger.info('Kafka Consumer connected');
  } catch (error) {
    logger.error({ err: error }, 'Error connecting to Kafka');
    throw error;
  }
};

export const disconnectKafka = async () => {
  try {
    await producer.disconnect();
    await consumer.disconnect();
    logger.info('Disconnected from Kafka');
  } catch (error) {
    logger.error({ err: error }, 'Error disconnecting from Kafka');
  }
};

export { kafka, producer, consumer };
