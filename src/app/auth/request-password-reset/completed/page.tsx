import type { Metadata } from 'next';
import Link from 'next/link';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { IAuthService } from '@/backend/services/auth';

export const metadata: Metadata = {
  title: 'Password Reset Requested',
  description: 'Password reset requested message',
};

interface AuthRequestPasswordResetCompletedPageProps {
  searchParams?: Promise<{ request_id?: string }>;
}

export default async function Page(props: AuthRequestPasswordResetCompletedPageProps) {
  const searchParams = await props?.searchParams;

  if (!searchParams?.request_id) {
    return <p className="text-md">Page URL is not correct</p>;
  }

  const authService: IAuthService = await container.getAsync(serviceIdentifiers.authService);
  const request = await authService.getResetPasswordRequestById(searchParams.request_id);

  if (!request) {
    return <p className="text-md mb-1 mt-0">Request to reset a password is not valid.</p>;
  }

  const expirationDate = request.expirationDate.toLocaleString();

  const query = new URLSearchParams(searchParams);
  const url = `${process.env.BASE_URL!}/auth/reset-password?${query}`;

  return (
    <>
      <p className="text-md mb-1 mt-0">
        Request to reset a password for your account has been created. It will be active until{' '}
        {expirationDate}. To go to page to reset the password, please click the link below or copy
        it into your browser address bar:
      </p>
      <Link className="text-blue-500 underline cursor-pointer text-md" href={url}>
        {url}
      </Link>
    </>
  );
}
