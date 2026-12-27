import { z } from 'zod';

export const signInFormSchema = z.object({
  email: z.email('errorIncorrectEmail').max(50),
  password: z.string('errorIncorrectPassword').min(6).max(50),
});

export type SignInFormSchema = z.infer<typeof signInFormSchema>;

export type SignInFormSchemaResponse = {
  message?: string;
  errors?: {
    [key in keyof SignInFormSchema]?: string[];
  };
};
