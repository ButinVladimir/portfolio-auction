import type { Metadata } from 'next';
import ResetPasswordForm from './_ui/ResetPasswordForm';

export const metadata: Metadata = {
  title: 'Password Reset',
  description: 'Password reset form',
};

interface AuthRequestPasswordChangeCompletedPageProps {
  searchParams?: Promise<{ token?: string }>;
}

export const instant = false;

export default async function Page(props: AuthRequestPasswordChangeCompletedPageProps) {
  const searchParams = await props?.searchParams;

  if (!searchParams?.token) {
    return <p className="text-md mb-1 mt-0">Page URL is not correct</p>;
  }

  return <ResetPasswordForm token={searchParams.token} />;
}
