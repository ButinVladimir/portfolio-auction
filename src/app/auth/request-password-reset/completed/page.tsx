import { Typography } from '@heroui/react';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import getUser from '@/app/_lib/get-user';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('RequestPasswordResetCompletedPage');

  return {
    title: t('title'),
    description: t('pageDescription'),
  };
}

export default async function RequestPasswordResetCompletedPage() {
  const user = await getUser();

  if (user) {
    redirect('/welcome');
  }

  const t = await getTranslations('RequestPasswordResetCompletedPage');

  return (
    <Typography type="body" className="mb-6">
      {t('message')}
    </Typography>
  );
}
