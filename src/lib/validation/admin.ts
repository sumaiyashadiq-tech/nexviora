import { z } from 'zod';

export const APP_ROLES = ['student', 'instructor', 'super_admin'] as const;

export const changeUserRoleSchema = z.object({
  targetUserId: z.string().uuid('Please select a valid user profile.'),
  newRole: z.enum(APP_ROLES),
  reason: z
    .string()
    .trim()
    .min(5, 'Please provide a brief audit reason (at least 5 characters).')
    .max(300, 'Reason must be 300 characters or fewer.'),
});

export type ChangeUserRoleInput = z.infer<typeof changeUserRoleSchema>;
