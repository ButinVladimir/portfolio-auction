'use server';

import { z } from 'zod';
import { redirect, RedirectType } from 'next/navigation';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { IAuthService } from '@/backend/services/auth';
import {
  RequestPasswordResetFormSchema,
  RequestPasswordResetFormSchemaResponse,
  requestPasswordResetFormSchema,
} from '../_lib/definitions';

export async function requestPasswordChange(
  payload: RequestPasswordResetFormSchema
): Promise<RequestPasswordResetFormSchemaResponse> {
  const validatedFields = requestPasswordResetFormSchema.safeParse(payload);

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      message: '',
    };
  }

  const email = validatedFields.data.email;

  try {
    const authService: IAuthService = await container.getAsync(serviceIdentifiers.authService);

    await authService.requestPasswordReset(email);
  } catch (error) {
    console.error(error);

    return {
      message: 'An error has occurred',
      errors: {},
    };
  }

  redirect(`/auth/request-password-reset/completed`, RedirectType.replace);
}
