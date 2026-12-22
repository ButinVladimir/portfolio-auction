'use server';

import { z } from 'zod';
import { redirect, RedirectType } from 'next/navigation';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { IAuthService } from '@/backend/services/auth';
import { signInFormSchema, SignInFormSchema, SignInFormSchemaResponse } from '../_lib/definitions';

export async function signIn(payload: SignInFormSchema): Promise<SignInFormSchemaResponse> {
  const validatedFields = signInFormSchema.safeParse(payload);

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      message: '',
    };
  }

  try {
    const authService: IAuthService = await container.getAsync(serviceIdentifiers.authService);
    const user = await authService.signIn(validatedFields.data);

    if (!user) {
      const errorMessage = 'An account email and/or password are incorrect';

      return {
        errors: { email: [errorMessage], password: [errorMessage] },
        message: '',
      };
    }
  } catch (error) {
    console.error(error);

    return {
      message: 'An error has occurred',
      errors: {},
    };
  }

  redirect('/account/dashboard', RedirectType.replace);
}
