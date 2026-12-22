import { z } from 'zod';

export const requestPasswordResetFormSchema = z.object({
  email: z.email('Email is incorrect').max(50),
});

export type RequestPasswordResetFormSchema = z.infer<typeof requestPasswordResetFormSchema>;

export type RequestPasswordResetFormSchemaResponse = {
  message?: string;
  errors?: {
    [key in keyof RequestPasswordResetFormSchema]?: string[];
  };
};
