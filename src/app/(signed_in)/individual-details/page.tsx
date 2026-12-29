import { Auth } from 'better-auth';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { io } from 'next/cache';
import { User } from '@/backend/services/auth';
import { UserType } from '@/backend/definitions';
import container from '@/backend/container';
import { IIndividualService } from '@/backend/services/individual';
import serviceIdentifiers from '@/backend/identifiers';
import IndividualDetailsForm from './_ui/IndividualDetailsForm';

export default async function IndividualDetailsPage() {
  const auth = await container.getAsync<Auth>(serviceIdentifiers.auth);
  await io();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user as User | undefined;

  if (!user || user.user_type !== UserType.individual) {
    notFound();
  }

  const individualService = await container.getAsync<IIndividualService>(
    serviceIdentifiers.individualService
  );
  const individualDetails = await individualService.getIndividualByUserId(user.id);

  if (!individualDetails) {
    notFound();
  }

  return <IndividualDetailsForm defaultValues={individualDetails} />;
}
