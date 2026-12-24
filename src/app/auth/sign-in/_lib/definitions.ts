import { z } from 'zod';

export const signInFormSchema = z.object({
  email: z.email('Email is incorrect').max(50),
  password: z.string('Password is incorrect').min(6).max(50),
});

export type SignInFormSchema = z.infer<typeof signInFormSchema>;

export type SignInFormSchemaResponse = {
  message?: string;
  errors?: {
    [key in keyof SignInFormSchema]?: string[];
  };
};
