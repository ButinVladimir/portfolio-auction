import { Typography } from '@heroui/react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import getUser from '@/app/_lib/get-user';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('SignUpCompletedPage');

  return {
    title: t('title'),
    description: t('pageDescription'),
  };
}

export default async function SignUpCompletedPage() {
  const user = await getUser();

  if (user) {
    redirect('/welcome');
  }

  const t = await getTranslations('SignUpCompletedPage');

  return (
    <Typography type="body" className="mb-6">
      {t('message')}
    </Typography>
  );
}
