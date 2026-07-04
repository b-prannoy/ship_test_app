"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cargoController = exports.CargoController = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const service_1 = require("./service");
class CargoController {
    addCargo = (0, express_async_handler_1.default)(async (req, res) => {
        const { cargoId, storageArea, weight, description } = req.body;
        const event = await service_1.cargoService.addCargo(cargoId, storageArea, weight, description);
        res.status(202).json({ message: 'CargoArrived event published', eventId: event.eventId });
    });
    removeCargo = (0, express_async_handler_1.default)(async (req, res) => {
        const { cargoId } = req.body;
        const event = await service_1.cargoService.removeCargo(cargoId);
        res.status(202).json({ message: 'CargoRemoved event published', eventId: event.eventId });
    });
    updateCargo = (0, express_async_handler_1.default)(async (req, res) => {
        const { cargoId, storageArea, weight, description } = req.body;
        const event = await service_1.cargoService.updateCargo(cargoId, storageArea, weight, description);
        res.status(202).json({ message: 'CargoUpdated event published', eventId: event.eventId });
    });
}
exports.CargoController = CargoController;
exports.cargoController = new CargoController();
