import { z } from 'zod';

export const createLogSchema = z.object({
  weight: z.number().positive('Вага має бути додатнім числом'),
  height: z.number().positive('Зріст має бути додатнім числом')
});