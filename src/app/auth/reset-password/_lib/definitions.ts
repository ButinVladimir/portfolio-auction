import { z } from 'zod';

export const resetPasswordFormSchema = z
  .object({
    password: z.string('Password is incorrect').min(1).max(50),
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

export type ResetPasswordFormSchema = z.infer<typeof resetPasswordFormSchema>;

export type ResetPasswordFormSchemaResponse = {
  message?: string;
  errors?: {
    [key in keyof ResetPasswordFormSchema]?: string[];
  };
};
