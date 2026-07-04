"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VehicleStatusSchema = exports.VehicleReleaseSchema = exports.VehicleAssignSchema = void 0;
const zod_1 = require("zod");
exports.VehicleAssignSchema = zod_1.z.object({
    body: zod_1.z.object({
        vehicleId: zod_1.z.string(),
        operator: zod_1.z.string(),
        location: zod_1.z.string(),
    }),
});
exports.VehicleReleaseSchema = zod_1.z.object({
    body: zod_1.z.object({
        vehicleId: zod_1.z.string(),
    }),
});
exports.VehicleStatusSchema = zod_1.z.object({
    body: zod_1.z.object({
        vehicleId: zod_1.z.string(),
        status: zod_1.z.enum(['AVAILABLE', 'OPERATING', 'OFFLINE', 'MAINTENANCE']),
    }),
});
