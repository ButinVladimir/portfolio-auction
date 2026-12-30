import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import getUser from '@/app/_lib/get-user';
import SignUpForm from './_ui/SignUpForm';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('SignUpPage');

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

  return <SignUpForm />;
}
