"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.producerService = void 0;
const kafka_1 = require("../config/kafka");
const logger_1 = require("../config/logger");
class ProducerService {
    /**
     * Publishes an event to the specified Kafka topic.
     * Ensures the event conforms to the EventContract schema.
     */
    async publishEvent(topic, event) {
        try {
            await kafka_1.producer.send({
                topic,
                messages: [
                    {
                        key: event.eventId, // Using eventId as key helps in partitioning if needed
                        value: JSON.stringify(event),
                    },
                ],
            });
            logger_1.logger.info({
                topic,
                eventId: event.eventId,
                eventType: event.eventType
            }, 'Successfully published Kafka event');
        }
        catch (error) {
            logger_1.logger.error({
                err: error,
                topic,
                eventId: event.eventId
            }, 'Failed to publish Kafka event');
            throw new Error(`Kafka publish failed for topic ${topic}`);
        }
    }
}
exports.producerService = new ProducerService();
