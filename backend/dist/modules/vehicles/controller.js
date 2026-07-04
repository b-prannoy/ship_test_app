"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.vehicleController = exports.VehicleController = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const service_1 = require("./service");
class VehicleController {
    assignVehicle = (0, express_async_handler_1.default)(async (req, res) => {
        const { vehicleId, operator, location } = req.body;
        const event = await service_1.vehicleService.assignVehicle(vehicleId, operator, location);
        res.status(202).json({ message: 'VehicleAssigned event published', eventId: event.eventId });
    });
    releaseVehicle = (0, express_async_handler_1.default)(async (req, res) => {
        const { vehicleId } = req.body;
        const event = await service_1.vehicleService.releaseVehicle(vehicleId);
        res.status(202).json({ message: 'VehicleReleased event published', eventId: event.eventId });
    });
    updateStatus = (0, express_async_handler_1.default)(async (req, res) => {
        const { vehicleId, status } = req.body;
        const event = await service_1.vehicleService.updateStatus(vehicleId, status);
        res.status(202).json({ message: 'VehicleStatusChanged event published', eventId: event.eventId });
    });
}
exports.VehicleController = VehicleController;
exports.vehicleController = new VehicleController();
