"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.containerService = exports.ContainerService = void 0;
const uuid_1 = require("uuid");
const producerService_1 = require("../../kafka/producerService");
const TOPIC = 'container-events';
const SOURCE = 'container-service';
class ContainerService {
    async selectContainer(containerId) {
        const event = {
            eventId: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
            eventType: 'ContainerSelected',
            source: SOURCE,
            payload: { containerId }
        };
        await producerService_1.producerService.publishEvent(TOPIC, event);
        return event;
    }
    async moveContainer(containerId, previousZone, newZone) {
        const event = {
            eventId: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
            eventType: 'ContainerMoved',
            source: SOURCE,
            payload: { containerId, previousZone, newZone }
        };
        await producerService_1.producerService.publishEvent(TOPIC, event);
        return event;
    }
    async updateStatus(containerId, status) {
        const event = {
            eventId: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
            eventType: 'ContainerStatusChanged',
            source: SOURCE,
            payload: { containerId, status }
        };
        await producerService_1.producerService.publishEvent(TOPIC, event);
        return event;
    }
}
exports.ContainerService = ContainerService;
exports.containerService = new ContainerService();
