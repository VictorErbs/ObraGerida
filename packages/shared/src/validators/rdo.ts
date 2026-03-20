import { z } from 'zod';

export const createRDOEquipeSchema = z.object({
  name: z.string().max(200),
  role: z.string().max(100),
  hours_worked: z.number().min(0).max(24),
});

export const createRDOServicoSchema = z.object({
  description: z.string(),
  quantity: z.number(),
  unit: z.string(),
});

export const createRDOMaterialSchema = z.object({
  material_id: z.string().uuid(),
  quantity: z.number(),
  type: z.enum(['recebido', 'utilizado']),
});

export const createRDOSchema = z.object({
  date: z.string().or(z.date()),
  weather: z.enum(['sol', 'nublado', 'chuva_fraca', 'chuva_forte', 'tempestade']),
  weather_obs: z.string().optional(),
  general_observations: z.string().optional(),
  equipe: z.array(createRDOEquipeSchema).optional(),
  servicos: z.array(createRDOServicoSchema).optional(),
  materiais: z.array(createRDOMaterialSchema).optional(),
});

export type CreateRDODto = z.infer<typeof createRDOSchema>;
