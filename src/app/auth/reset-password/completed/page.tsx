import { Typography, Link } from '@heroui/react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import NextLink from 'next/link';

export const metadata: Metadata = {
  title: 'Password Reset Completed',
  description: 'Password reset completed message',
};

export const instant = false;

export default async function ResetPasswordCompletedPage() {
  const t = await getTranslations('ResetPasswordCompletedPage');

  return (
    <>
      <Typography type="body" className="mb-6">
        {t('message')}
      </Typography>
      <NextLink href="/auth/sign-in">
        <Link>{t('signIn')}</Link>
      </NextLink>
    </>
  );
}
