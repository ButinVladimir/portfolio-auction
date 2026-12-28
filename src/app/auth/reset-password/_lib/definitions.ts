import { z } from 'zod';

export const changePasswordFormSchema = z
  .object({
    password: z.string('errorIncorrectPassword').min(6).max(50),
    confirm_password: z.string(),
  })
  .refine(
    ({ password, confirm_password }) => {
      return password === confirm_password;
    },
    {
      path: ['confirm_password'],
      error: 'errorPasswordsDoNotMatch',
    }
  );

export type ResetPasswordFormSchema = z.infer<typeof changePasswordFormSchema>;

export type ResetPasswordFormSchemaResponse = {
  message?: string;
  errors?: {
    [key in keyof ResetPasswordFormSchema]?: string[];
  };
};
