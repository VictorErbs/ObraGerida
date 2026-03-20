import { z } from 'zod';
import { StatusObra } from '../enums/index.js';

export const createObraSchema = z.object({
  name: z.string().min(3).max(300),
  address: z.string(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  start_date: z.string().or(z.date()),
  expected_end_date: z.string().or(z.date()).optional(),
  initial_budget: z.number().positive(),
});

export type CreateObraDto = z.infer<typeof createObraSchema>;

export const updateObraSchema = createObraSchema.partial().extend({
  status: z.nativeEnum(StatusObra).optional(),
  progress_percent: z.number().min(0).max(100).optional(),
});

export type UpdateObraDto = z.infer<typeof updateObraSchema>;
