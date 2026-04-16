import { z } from 'zod';

export const createBookingSchema = z.object({
  classId: z.string().uuid('Некоректний ID тренування')
});