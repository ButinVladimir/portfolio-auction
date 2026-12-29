'use server';

import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { IAuthService } from '@/backend/services/auth';
import { redirect } from 'next/navigation';
import { DeleteAccountResponse } from '../_lib/definitions';

export default async function deleteAccount(): Promise<DeleteAccountResponse> {
  try {
    const authService = await container.getAsync<IAuthService>(serviceIdentifiers.authService);
    await authService.deleteUser();
  } catch (error) {
    console.error(error);

    return {
      message: 'An error has occurred',
    };
  }

  redirect('/auth/sign-in');
}
