"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = void 0;
const zod_1 = require("zod");
const logger_1 = require("../config/logger");
const errorHandler = (err, req, res, next) => {
    if (err instanceof zod_1.ZodError) {
        logger_1.logger.warn({ err }, 'Validation Error');
        return res.status(400).json({
            error: 'Validation failed',
            details: err.issues,
        });
    }
    // Handle Kafka errors or general application errors
    const isKafkaError = err.message?.toLowerCase().includes('kafka');
    const statusCode = isKafkaError ? 503 : 500;
    const message = isKafkaError ? 'Service Unavailable (Message Broker Error)' : 'Internal Server Error';
    logger_1.logger.error({ err, path: req.path, body: req.body }, message);
    res.status(statusCode).json({
        error: message,
        ...(process.env.NODE_ENV === 'development' && { details: err.message })
    });
};
exports.errorHandler = errorHandler;
