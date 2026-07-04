import { z } from 'zod';

export const CargoAddSchema = z.object({
  body: z.object({
    cargoId: z.string(),
    storageArea: z.string(),
    weight: z.number().positive(),
    description: z.string(),
  }),
});

export const CargoRemoveSchema = z.object({
  body: z.object({
    cargoId: z.string(),
  }),
});

export const CargoUpdateSchema = z.object({
  body: z.object({
    cargoId: z.string(),
    storageArea: z.string().optional(),
    weight: z.number().positive().optional(),
    description: z.string().optional(),
  }),
});
