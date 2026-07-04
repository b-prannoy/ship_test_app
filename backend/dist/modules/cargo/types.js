"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CargoUpdateSchema = exports.CargoRemoveSchema = exports.CargoAddSchema = void 0;
const zod_1 = require("zod");
exports.CargoAddSchema = zod_1.z.object({
    body: zod_1.z.object({
        cargoId: zod_1.z.string(),
        storageArea: zod_1.z.string(),
        weight: zod_1.z.number().positive(),
        description: zod_1.z.string(),
    }),
});
exports.CargoRemoveSchema = zod_1.z.object({
    body: zod_1.z.object({
        cargoId: zod_1.z.string(),
    }),
});
exports.CargoUpdateSchema = zod_1.z.object({
    body: zod_1.z.object({
        cargoId: zod_1.z.string(),
        storageArea: zod_1.z.string().optional(),
        weight: zod_1.z.number().positive().optional(),
        description: zod_1.z.string().optional(),
    }),
});
