'use server';

import { z } from 'zod';
import { redirect, RedirectType } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { IAuthService } from '@/backend/services/auth';
import { signUpFormSchema, SignUpFormSchema, SignUpFormResponse } from '../_lib/definitions';

export async function signUp(payload: SignUpFormSchema): Promise<SignUpFormResponse> {
  const validatedFields = signUpFormSchema.safeParse(payload);

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  try {
    const authService: IAuthService = await container.getAsync(serviceIdentifiers.authService);

    await authService.signUp(validatedFields.data);
  } catch (error) {
    console.error(error);

    return {
      code: 'GENERIC_ERROR',
      errors: {},
    };
  }

  revalidatePath('/auth');
  redirect(`/auth/sign-up/completed`, RedirectType.replace);
}
