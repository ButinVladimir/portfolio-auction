'use server';

import { z } from 'zod';
import { redirect, RedirectType } from 'next/navigation';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { IAuthService } from '@/backend/services/auth';
import {
  ResetPasswordFormSchema,
  ResetPasswordFormSchemaResponse,
  resetPasswordFormSchema,
} from '../_lib/definitions';

export async function resetPassword(
  requestId: string,
  payload: ResetPasswordFormSchema
): Promise<ResetPasswordFormSchemaResponse> {
  const validatedFields = resetPasswordFormSchema.safeParse(payload);

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
      message: '',
    };
  }

  try {
    const authService: IAuthService = await container.getAsync(serviceIdentifiers.authService);
    const request = await authService.getResetPasswordRequestById(requestId);

    if (!request) {
      throw new Error('Invalid request to reset a password');
    }

    await authService.changePassword(request, validatedFields.data.password);
  } catch (error) {
    console.error(error);

    return {
      message: 'An error has occurred',
      errors: {},
    };
  }

  redirect('/auth/reset-password/completed', RedirectType.replace);
}
