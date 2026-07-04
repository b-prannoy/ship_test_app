"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.consumer = exports.producer = exports.kafka = exports.disconnectKafka = exports.connectKafka = void 0;
const kafkajs_1 = require("kafkajs");
const logger_1 = require("./logger");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const brokers = process.env.KAFKA_BROKER ? process.env.KAFKA_BROKER.split(',') : ['localhost:9092'];
const kafka = new kafkajs_1.Kafka({
    clientId: 'backend-app',
    brokers,
    logLevel: kafkajs_1.logLevel.ERROR,
});
exports.kafka = kafka;
const producer = kafka.producer();
exports.producer = producer;
const consumer = kafka.consumer({ groupId: 'backend-group' });
exports.consumer = consumer;
const connectKafka = async () => {
    try {
        logger_1.logger.info('Connecting to Kafka...');
        await producer.connect();
        logger_1.logger.info('Kafka Producer connected');
        await consumer.connect();
        logger_1.logger.info('Kafka Consumer connected');
    }
    catch (error) {
        logger_1.logger.error({ err: error }, 'Error connecting to Kafka');
        throw error;
    }
};
exports.connectKafka = connectKafka;
const disconnectKafka = async () => {
    try {
        await producer.disconnect();
        await consumer.disconnect();
        logger_1.logger.info('Disconnected from Kafka');
    }
    catch (error) {
        logger_1.logger.error({ err: error }, 'Error disconnecting from Kafka');
    }
};
exports.disconnectKafka = disconnectKafka;
