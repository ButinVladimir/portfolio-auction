import { Typography } from '@heroui/react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

export const metadata: Metadata = {
  title: 'Sign Up Completed',
  description: 'Sign up completed message',
};

export const instant = false;

export default async function SignUpCompletedPage() {
  const t = await getTranslations('SignUpCompletedPage');

  return (
    <Typography type="body" className="mb-6">
      {t('message')}
    </Typography>
  );
}
