'use server';

import { z } from 'zod';
import { Auth } from 'better-auth';
import { headers } from 'next/headers';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { revalidatePath } from 'next/cache';
import { legalEntityDetailsFormSchema, LegalEntityDetailsFormSchema } from '@/app/_lib/definitions';
import { UserType } from '@/backend/definitions';
import { User } from '@/backend/services/auth';
import { ILegalEntityService } from '@/backend/services/legal-entity';
import { LegalEntityDetailsFormResponse } from '../_lib/definitions';

export async function updateLegalEntityDetails(
  payload: LegalEntityDetailsFormSchema
): Promise<LegalEntityDetailsFormResponse> {
  const validatedFields = legalEntityDetailsFormSchema.safeParse(payload);

  if (!validatedFields.success) {
    return {
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  try {
    const auth = await container.getAsync<Auth>(serviceIdentifiers.auth);
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    const user = session?.user as User | undefined;

    if (!user || user.user_type !== UserType.legalEntity) {
      throw new Error('Invalid user');
    }

    const legalEntityService: ILegalEntityService = await container.getAsync(
      serviceIdentifiers.legalEntityService
    );

    await legalEntityService.updateLegalEntityByUserId(user.id, validatedFields.data);
  } catch (error) {
    console.error(error);

    return {
      message: 'An error has occurred',
      errors: {},
    };
  }

  revalidatePath('/legal-entity-details');
}
