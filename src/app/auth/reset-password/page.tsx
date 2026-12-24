import type { Metadata } from 'next';
import ChangePasswordForm from './_ui/ResetPasswordForm';

export const metadata: Metadata = {
  title: 'Password Reset',
  description: 'Password reset form',
};

interface AuthRequestPasswordChangeCompletedPageProps {
  searchParams?: Promise<{ token?: string }>;
}

export default async function Page(props: AuthRequestPasswordChangeCompletedPageProps) {
  const searchParams = await props?.searchParams;

  if (!searchParams?.token) {
    return <p className="text-md mb-1 mt-0">Page URL is not correct</p>;
  }

  return (
    <div className="flex flex-col gap-2 w-full rounded-md border border-gray-500 p-4 outline-1 outline-gray-100">
      <ChangePasswordForm token={searchParams.token} />
    </div>
  );
}
