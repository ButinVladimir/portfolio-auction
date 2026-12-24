import { z } from 'zod';

export const changePasswordFormSchema = z
  .object({
    password: z.string('Password is incorrect').min(6).max(50),
    confirm_password: z.string(),
  })
  .refine(
    ({ password, confirm_password }) => {
      return password === confirm_password;
    },
    {
      path: ['confirm_password'],
      error: "Passwords don't match",
    }
  );

export type ChangePasswordFormSchema = z.infer<typeof changePasswordFormSchema>;

export type ChangePasswordFormSchemaResponse = {
  message?: string;
  errors?: {
    [key in keyof ChangePasswordFormSchema]?: string[];
  };
};
