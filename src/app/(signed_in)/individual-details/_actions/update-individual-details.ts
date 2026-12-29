'use server';

import { z } from 'zod';
import { Auth } from 'better-auth';
import { headers } from 'next/headers';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { individualDetailsFormSchema, IndividualDetailsFormSchema } from '@/app/_lib/definitions';
import { IIndividualService } from '@/backend/services/individual';
import { IndividualDetailsFormResponse } from '../_lib/definitions';
import { UserType } from '@/backend/definitions';
import { User } from '@/backend/services/auth';
import { revalidatePath } from 'next/cache';

export async function updateIndividualDetails(
  payload: IndividualDetailsFormSchema
): Promise<IndividualDetailsFormResponse> {
  const validatedFields = individualDetailsFormSchema.safeParse(payload);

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

    if (!user || user.user_type !== UserType.individual) {
      throw new Error('Invalid user');
    }

    const individualService: IIndividualService = await container.getAsync(
      serviceIdentifiers.individualService
    );

    await individualService.updateIndividualByUserId(user.id, validatedFields.data);
  } catch (error) {
    console.error(error);

    return {
      message: 'An error has occurred',
      errors: {},
    };
  }

  revalidatePath('/individual-details');
}
