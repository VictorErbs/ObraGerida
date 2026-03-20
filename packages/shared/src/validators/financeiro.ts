import { z } from 'zod';

export const createLancamentoSchema = z.object({
  category: z.enum(['material', 'mao_obra', 'equipamento', 'servico_terceiro', 'outros']),
  description: z.string().min(1),
  amount: z.number().positive(),
  type: z.enum(['previsto', 'realizado']),
  date: z.string().or(z.date()),
  invoice_number: z.string().optional(),
  etapa_id: z.string().uuid().optional(),
});

export type CreateLancamentoDto = z.infer<typeof createLancamentoSchema>;

export const updateLancamentoSchema = createLancamentoSchema.partial();

export type UpdateLancamentoDto = z.infer<typeof updateLancamentoSchema>;
