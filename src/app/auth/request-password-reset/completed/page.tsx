import { Typography } from '@heroui/react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export const metadata: Metadata = {
  title: 'Password Reset Requested',
  description: 'Password reset requested message',
};

export const instant = false;

export default async function RequestPasswordResetCompletedPage() {
  const t = await getTranslations('RequestPasswordResetCompletedPage');

  return (
    <Typography type="body" className="mb-6">
      {t('message')}
    </Typography>
  );
}
