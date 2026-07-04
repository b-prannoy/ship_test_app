"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContainerStatusSchema = exports.ContainerMoveSchema = exports.ContainerSelectSchema = void 0;
const zod_1 = require("zod");
exports.ContainerSelectSchema = zod_1.z.object({
    body: zod_1.z.object({
        containerId: zod_1.z.string(),
    }),
});
exports.ContainerMoveSchema = zod_1.z.object({
    body: zod_1.z.object({
        containerId: zod_1.z.string(),
        previousZone: zod_1.z.string(),
        newZone: zod_1.z.string(),
    }),
});
exports.ContainerStatusSchema = zod_1.z.object({
    body: zod_1.z.object({
        containerId: zod_1.z.string(),
        status: zod_1.z.enum(['EMPTY', 'OCCUPIED', 'RESERVED', 'MAINTENANCE']),
    }),
});
