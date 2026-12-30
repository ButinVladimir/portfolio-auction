import { getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import getUser from '@/app/_lib/get-user';
import SignInForm from './_ui/SignInForm';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('SignInPage');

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

  return <SignInForm />;
}
