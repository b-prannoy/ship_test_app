"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cargoService = exports.CargoService = void 0;
const uuid_1 = require("uuid");
const producerService_1 = require("../../kafka/producerService");
const TOPIC = 'cargo-events';
const SOURCE = 'cargo-service';
class CargoService {
    async addCargo(cargoId, storageArea, weight, description) {
        const event = {
            eventId: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
            eventType: 'CargoArrived',
            source: SOURCE,
            payload: { cargoId, storageArea, weight, description }
        };
        await producerService_1.producerService.publishEvent(TOPIC, event);
        return event;
    }
    async removeCargo(cargoId) {
        const event = {
            eventId: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
            eventType: 'CargoRemoved',
            source: SOURCE,
            payload: { cargoId }
        };
        await producerService_1.producerService.publishEvent(TOPIC, event);
        return event;
    }
    async updateCargo(cargoId, storageArea, weight, description) {
        const event = {
            eventId: (0, uuid_1.v4)(),
            timestamp: new Date().toISOString(),
            eventType: 'CargoUpdated',
            source: SOURCE,
            payload: { cargoId, storageArea, weight, description }
        };
        await producerService_1.producerService.publishEvent(TOPIC, event);
        return event;
    }
}
exports.CargoService = CargoService;
exports.cargoService = new CargoService();
