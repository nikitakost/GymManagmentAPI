import { z } from 'zod';

export const issueMembershipSchema = z.object({
  userId: z.string().uuid('Некоректний ID користувача'),
  durationDays: z.number().int().positive('Кількість днів має бути більшою за 0')
});