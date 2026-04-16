import { z } from 'zod';

export const createClassSchema = z.object({
  title: z.string().min(3, 'Назва занадто коротка'),
  description: z.string().optional(),
  startTime: z.string().datetime('Некоректний формат дати та часу'),
  capacity: z.number().int().positive().default(10)
});