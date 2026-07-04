import { z } from 'zod';

export const ContainerSelectSchema = z.object({
  body: z.object({
    containerId: z.string(),
  }),
});

export const ContainerMoveSchema = z.object({
  body: z.object({
    containerId: z.string(),
    previousZone: z.string(),
    newZone: z.string(),
  }),
});

export const ContainerStatusSchema = z.object({
  body: z.object({
    containerId: z.string(),
    status: z.enum(['EMPTY', 'OCCUPIED', 'RESERVED', 'MAINTENANCE']),
  }),
});
