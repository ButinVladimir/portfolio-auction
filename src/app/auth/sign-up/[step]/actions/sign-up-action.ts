'use server';

import { z } from 'zod';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { SignUpUserCompleteInput, IAuthService } from '@/backend/services/auth';

const signUpFormSchema = z
  .object({
    email: z.email(),
    password: z.string(),
    confirmPassword: z.string(),
  })
  .refine(
    ({ password, confirmPassword }) => {
      return password === confirmPassword;
    },
    {
      path: ['confirmPassword'],
      error: "Passwords don't match",
    }
  );

export type SignUpFormState = {
  errors?: {
    email?: string[];
    password?: string[];
    confirmPassword?: string[];
  };
  message?: string;
  prevValues: FormData;
};

export type SignUpFormPayload = {
  email?: string;
  password?: string;
  confirmPassword?: string;
};

export async function signUp(prevState: SignUpFormState, formData: FormData) {
  const formValues: SignUpFormPayload = {
    email: formData.get('email')?.toString(),
    password: formData.get('password')?.toString(),
    confirmPassword: formData.get('confirmPassword')?.toString(),
  };
  const validatedFields = signUpFormSchema.safeParse(formValues);

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      prevValues: formData,
    };
  }

  try {
    const usersService: IAuthService = await container.getAsync(serviceIdentifiers.authService);
    const user = await usersService.signUp(formValues as SignUpUserCompleteInput);
    console.log(user);
  } catch (error) {
    console.error(error);

    return {
      message: 'An error has occurred',
      prevValues: formData,
    };
  }

  return {
    message: 'Yay',
    prevValues: formData,
  };
}
