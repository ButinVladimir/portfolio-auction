import { Auth } from 'better-auth';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { io } from 'next/cache';
import { User } from '@/backend/services/auth';
import { UserType } from '@/backend/definitions';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { ILegalEntityService } from '@/backend/services/legal-entity';
import LegalEntityDetailsForm from './_ui/LegalEntityDetailsForm';

export default async function LegalEntityDetailsPage() {
  const auth = await container.getAsync<Auth>(serviceIdentifiers.auth);
  await io();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user as User | undefined;

  if (!user || user.user_type !== UserType.legalEntity) {
    notFound();
  }

  const legalEntityService = await container.getAsync<ILegalEntityService>(
    serviceIdentifiers.legalEntityService
  );
  const legalEntityDetails = await legalEntityService.getLegalEntityByUserId(user.id);

  if (!legalEntityDetails) {
    notFound();
  }

  return <LegalEntityDetailsForm defaultValues={legalEntityDetails} />;
}
