import { Typography, linkVariants } from '@heroui/react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import NextLink from 'next/link';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('ResetPasswordCompletedPage');

  return {
    title: t('title'),
    description: t('pageDescription'),
  };
}

export default async function ResetPasswordCompletedPage() {
  const t = await getTranslations('ResetPasswordCompletedPage');

  const slots = linkVariants();

  return (
    <>
      <Typography type="body" className="mb-6">
        {t('message')}
      </Typography>

      <NextLink className={slots.base()} href="/auth/sign-in">
        {t('signIn')}
      </NextLink>
    </>
  );
}
