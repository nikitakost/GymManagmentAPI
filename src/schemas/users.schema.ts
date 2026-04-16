import { z } from 'zod';

export const updateRoleSchema = z.object({
  role: z.enum(['ADMIN', 'TRAINER', 'MEMBER'], {
    message: 'Роль має бути ADMIN, TRAINER або MEMBER'
  })
});