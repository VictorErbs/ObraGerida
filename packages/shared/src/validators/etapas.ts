import { z } from 'zod';

export const createEtapaSchema = z.object({
  name: z.string().min(1).max(300),
  planned_start_date: z.string().or(z.date()),
  planned_end_date: z.string().or(z.date()),
  parent_id: z.string().uuid().optional(),
  order: z.number().int().optional(),
  color: z.string().length(7).optional(),
});

export type CreateEtapaDto = z.infer<typeof createEtapaSchema>;

export const updateEtapaSchema = createEtapaSchema.partial().extend({
  real_start_date: z.string().or(z.date()).optional(),
  real_end_date: z.string().or(z.date()).optional(),
  progress_percent: z.number().min(0).max(100).optional(),
});

export type UpdateEtapaDto = z.infer<typeof updateEtapaSchema>;
