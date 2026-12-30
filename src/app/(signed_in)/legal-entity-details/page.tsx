import { type Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import { UserType } from '@/backend/definitions';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { ILegalEntityService } from '@/backend/services/legal-entity';
import getUser from '@/app/_lib/get-user';
import LegalEntityDetailsForm from './_ui/LegalEntityDetailsForm';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('legalEntityDetails');

  return {
    title: t('title'),
    description: t('pageDescription'),
  };
}

export default async function LegalEntityDetailsPage() {
  const user = await getUser();

  if (!user) {
    redirect('/auth/sign-in');
  }

  if (user.user_type !== UserType.legalEntity) {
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
