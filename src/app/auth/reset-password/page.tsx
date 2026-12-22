import type { Metadata } from 'next';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { IAuthService } from '@/backend/services/auth';
import ResetPasswordForm from './_ui/ResetPasswordForm';

export const metadata: Metadata = {
  title: 'Password Reset',
  description: 'Password reset form',
};

interface AuthRequestPasswordResetCompletedPageProps {
  searchParams?: Promise<{ request_id?: string }>;
}

export default async function Page(props: AuthRequestPasswordResetCompletedPageProps) {
  const searchParams = await props?.searchParams;

  if (!searchParams?.request_id) {
    return <p className="text-md mb-1 mt-0">Page URL is not correct</p>;
  }

  const authService: IAuthService = await container.getAsync(serviceIdentifiers.authService);
  const request = await authService.getResetPasswordRequestById(searchParams.request_id);

  if (!request) {
    return <p className="text-md mb-1 mt-0">Request to reset a password is not valid.</p>;
  }

  return (
    <div className="flex flex-col gap-2 w-full rounded-md border border-gray-500 p-4 outline-1 outline-gray-100">
      <ResetPasswordForm requestId={searchParams.request_id} />
    </div>
  );
}
