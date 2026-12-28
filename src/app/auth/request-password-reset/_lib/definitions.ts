import { z } from 'zod';

export const requestPasswordResetFormSchema = z.object({
  email: z.email('errorIncorrectEmail').max(50),
});

export type RequestPasswordResetFormSchema = z.infer<typeof requestPasswordResetFormSchema>;

export type RequestPasswordResetFormSchemaResponse = {
  code?: string;
  errors?: {
    [key in keyof RequestPasswordResetFormSchema]?: string[];
  };
};
