import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import RequestPasswordResetForm from './_ui/RequestPasswordResetForm';
import getUser from '@/app/_lib/get-user';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('RequestPasswordResetPage');

  return {
    title: t('title'),
    description: t('pageDescription'),
  };
}

export default async function Page() {
  const user = await getUser();

  if (user) {
    redirect('/welcome');
  }

  return <RequestPasswordResetForm />;
}
