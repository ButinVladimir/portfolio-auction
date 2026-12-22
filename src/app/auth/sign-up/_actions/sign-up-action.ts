'use server';

import { z } from 'zod';
import { redirect, RedirectType } from 'next/navigation';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { IAuthService } from '@/backend/services/auth';
import { signUpFormSchema, SignUpFormSchema, SignUpFormResponse } from '../_lib/definitions';

export async function signUp(payload: SignUpFormSchema): Promise<SignUpFormResponse> {
  const validatedFields = signUpFormSchema.safeParse(payload);

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      message: '',
    };
  }

  let confirmationId: string;

  try {
    const authService: IAuthService = await container.getAsync(serviceIdentifiers.authService);
    const existingUser = await authService.getUserByEmail(validatedFields.data.user_email);

    if (existingUser) {
      return {
        errors: {
          user_email: ['An user with selected email already exists'],
        },
      };
    }

    confirmationId = await authService.signUp(validatedFields.data);
  } catch (error) {
    console.error(error);

    return {
      message: 'An error has occurred',
      errors: {},
    };
  }

  const query = new URLSearchParams({
    confirmation_id: confirmationId,
  });

  redirect(`/auth/sign-up/completed?${query.toString()}`, RedirectType.replace);
}
