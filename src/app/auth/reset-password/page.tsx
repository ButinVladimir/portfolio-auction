import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import getUser from '@/app/_lib/get-user';
import ResetPasswordForm from './_ui/ResetPasswordForm';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('ResetPasswordPage');

  return {
    title: t('title'),
    description: t('pageDescription'),
  };
}

interface AuthRequestPasswordResetCompletedPageProps {
  searchParams?: Promise<{ token?: string }>;
}

export default async function Page(props: AuthRequestPasswordResetCompletedPageProps) {
  const user = await getUser();

  if (user) {
    redirect('/welcome');
  }

  const searchParams = await props?.searchParams;

  if (!searchParams?.token) {
    return <p className="text-md mb-1 mt-0">Page URL is not correct</p>;
  }

  return <ResetPasswordForm token={searchParams.token} />;
}
