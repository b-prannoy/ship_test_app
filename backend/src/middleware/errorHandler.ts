import { Request, Response, NextFunction } from 'express';
import { ZodError } from 'zod';
import { logger } from '../config/logger';

export const errorHandler = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  err: any,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction
) => {
  if (err instanceof ZodError) {
    logger.warn({ err }, 'Validation Error');
    return res.status(400).json({
      error: 'Validation failed',
      details: err.issues,
    });
  }

  // Handle Kafka errors or general application errors
  const isKafkaError = err.message?.toLowerCase().includes('kafka');
  const statusCode = isKafkaError ? 503 : 500;
  const message = isKafkaError ? 'Service Unavailable (Message Broker Error)' : 'Internal Server Error';

  logger.error({ err, path: req.path, body: req.body }, message);

  res.status(statusCode).json({
    error: message,
    ...(process.env.NODE_ENV === 'development' && { details: err.message })
  });
};
