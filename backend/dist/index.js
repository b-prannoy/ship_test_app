"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const http_1 = __importDefault(require("http"));
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const socket_1 = require("./socket");
const logger_1 = require("./config/logger");
const health_1 = __importDefault(require("./routes/health"));
const kafka_1 = require("./config/kafka");
const errorHandler_1 = require("./middleware/errorHandler");
// Domain Routes
const routes_1 = __importDefault(require("./modules/containers/routes"));
const routes_2 = __importDefault(require("./modules/vehicles/routes"));
const routes_3 = __importDefault(require("./modules/cargo/routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const server = http_1.default.createServer(app);
app.use((0, cors_1.default)());
app.use(express_1.default.json());
// Routes
app.use('/health', health_1.default);
app.use('/api/container', routes_1.default);
app.use('/api/vehicle', routes_2.default);
app.use('/api/cargo', routes_3.default);
// Error Handling Middleware (must be after routes)
app.use(errorHandler_1.errorHandler);
// Socket.io
(0, socket_1.initializeSocket)(server);
const PORT = process.env.PORT || 4000;
async function startServer() {
    try {
        await (0, kafka_1.connectKafka)();
        server.listen(PORT, () => {
            logger_1.logger.info(`Server is running on port ${PORT}`);
        });
    }
    catch (error) {
        logger_1.logger.error({ err: error }, 'Failed to start server');
        process.exit(1);
    }
}
startServer();
