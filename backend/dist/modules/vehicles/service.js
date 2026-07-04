"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehicleService = exports.VehicleService = void 0;
const uuid_1 = require("uuid");
const producerService_1 = require("../../kafka/producerService");
const TOPIC = 'vehicle-events';
const SOURCE = 'vehicle-service';
class VehicleService {
    async assignVehicle(vehicleId, operator, location) {
        const event = {
            eventId: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
            eventType: 'VehicleAssigned',
            source: SOURCE,
            payload: { vehicleId, operator, location }
        };
        await producerService_1.producerService.publishEvent(TOPIC, event);
        return event;
    }
    async releaseVehicle(vehicleId) {
        const event = {
            eventId: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
            eventType: 'VehicleReleased',
            source: SOURCE,
            payload: { vehicleId }
        };
        await producerService_1.producerService.publishEvent(TOPIC, event);
        return event;
    }
    async updateStatus(vehicleId, status) {
        const event = {
            eventId: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
            eventType: 'VehicleStatusChanged',
            source: SOURCE,
            payload: { vehicleId, status }
        };
        await producerService_1.producerService.publishEvent(TOPIC, event);
        return event;
    }
}
exports.VehicleService = VehicleService;
exports.vehicleService = new VehicleService();
