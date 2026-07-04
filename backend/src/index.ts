import express from 'express';
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import { initializeSocket } from './socket';
import { logger } from './config/logger';
import healthRoute from './routes/health';
import { connectKafka } from './config/kafka';
import { setupKafkaConsumer } from './events/consumer';
import { errorHandler } from './middleware/errorHandler';

// Domain Routes
import containerRoutes from './modules/containers/routes';
import vehicleRoutes from './modules/vehicles/routes';
import cargoRoutes from './modules/cargo/routes';

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

// Routes
app.use('/health', healthRoute);
app.use('/api/container', containerRoutes);
app.use('/api/vehicle', vehicleRoutes);
app.use('/api/cargo', cargoRoutes);

// Error Handling Middleware (must be after routes)
app.use(errorHandler);

// Socket.io
initializeSocket(server);

export const PORT = process.env.PORT || 4000;

export async function startServer() {
  try {
    await connectKafka();
    await setupKafkaConsumer();
    server.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    logger.error({ err: error }, 'Failed to start server');
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

export { app, server };
