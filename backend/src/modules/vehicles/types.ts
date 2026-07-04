import { z } from 'zod';

export const VehicleAssignSchema = z.object({
  body: z.object({
    vehicleId: z.string(),
    operator: z.string(),
    location: z.string(),
  }),
});

export const VehicleReleaseSchema = z.object({
  body: z.object({
    vehicleId: z.string(),
  }),
});

export const VehicleStatusSchema = z.object({
  body: z.object({
    vehicleId: z.string(),
    status: z.enum(['AVAILABLE', 'OPERATING', 'OFFLINE', 'MAINTENANCE']),
  }),
});
