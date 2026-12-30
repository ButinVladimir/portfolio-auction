import { type Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound, redirect } from 'next/navigation';
import { UserType } from '@/backend/definitions';
import container from '@/backend/container';
import { IIndividualService } from '@/backend/services/individual';
import serviceIdentifiers from '@/backend/identifiers';
import IndividualDetailsForm from './_ui/IndividualDetailsForm';
import getUser from '@/app/_lib/get-user';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('individualDetails');

  return {
    title: t('title'),
    description: t('pageDescription'),
  };
}

export default async function IndividualDetailsPage() {
  const user = await getUser();

  if (!user) {
    redirect('/auth/sign-in');
  }

  if (user.user_type !== UserType.individual) {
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
