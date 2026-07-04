"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.containerController = exports.ContainerController = void 0;
const express_async_handler_1 = __importDefault(require("express-async-handler"));
const service_1 = require("./service");
class ContainerController {
    selectContainer = (0, express_async_handler_1.default)(async (req, res) => {
        const { containerId } = req.body;
        const event = await service_1.containerService.selectContainer(containerId);
        res.status(202).json({ message: 'ContainerSelected event published', eventId: event.eventId });
    });
    moveContainer = (0, express_async_handler_1.default)(async (req, res) => {
        const { containerId, previousZone, newZone } = req.body;
        const event = await service_1.containerService.moveContainer(containerId, previousZone, newZone);
        res.status(202).json({ message: 'ContainerMoved event published', eventId: event.eventId });
    });
    updateStatus = (0, express_async_handler_1.default)(async (req, res) => {
        const { containerId, status } = req.body;
        const event = await service_1.containerService.updateStatus(containerId, status);
        res.status(202).json({ message: 'ContainerStatusChanged event published', eventId: event.eventId });
    });
}
exports.ContainerController = ContainerController;
exports.containerController = new ContainerController();
