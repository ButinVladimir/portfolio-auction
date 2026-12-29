import { z } from 'zod';

export enum AccountSettingsForm {
  changeEmail = 'change-email',
  changePassword = 'change-password',
  deleteAccount = 'delete-account',
}

export const changeEmailFormSchema = z.object({
  new_email: z.email('errorIncorrectNewEmail').max(50),
});

export type ChangeEmailFormSchema = z.infer<typeof changeEmailFormSchema>;

export const changePasswordFormSchema = z
  .object({
    current_password: z.string('errorIncorrectPassword').min(6).max(50),
    new_password: z.string('errorIncorrectPassword').min(6).max(50),
    confirm_password: z.string(),
  })
  .refine(({ new_password, confirm_password }) => new_password === confirm_password, {
    path: ['confirmPassword'],
    error: 'errorPasswordsDoNotMatch',
  });

export type ChangePasswordFormSchema = z.infer<typeof changePasswordFormSchema>;

export type DeleteAccountResponse = {
  message?: string;
};
