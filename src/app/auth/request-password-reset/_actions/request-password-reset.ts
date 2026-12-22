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

export async function requestPasswordReset(
  payload: RequestPasswordResetFormSchema
): Promise<RequestPasswordResetFormSchemaResponse> {
  const validatedFields = requestPasswordResetFormSchema.safeParse(payload);

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      message: '',
    };
  }

  let requestId: string;
  const email = validatedFields.data.email;

  try {
    const authService: IAuthService = await container.getAsync(serviceIdentifiers.authService);
    const existingUser = await authService.getUserByEmail(email);

    if (!existingUser) {
      return {
        errors: {
          email: ['An user with selected email does not exists'],
        },
      };
    }

    requestId = await authService.requestPasswordReset(existingUser.id);
  } catch (error) {
    console.error(error);

    return {
      message: 'An error has occurred',
      errors: {},
    };
  }

  const query = new URLSearchParams({
    request_id: requestId,
  });

  redirect(`/auth/request-password-reset/completed?${query.toString()}`, RedirectType.replace);
}
