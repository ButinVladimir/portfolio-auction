import type { Metadata } from 'next';
import Link from 'next/link';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { IAuthService } from '@/backend/services/auth';

export const metadata: Metadata = {
  title: 'Account Confirmation',
  description: 'Confirmation of a new account',
};

interface AuthSignUpCompletedPageProps {
  searchParams?: Promise<{ confirmation_id?: string }>;
}

export default async function Page(props: AuthSignUpCompletedPageProps) {
  const searchParams = await props?.searchParams;

  if (!searchParams?.confirmation_id) {
    return <p className="text-md">Page URL is not correct</p>;
  }

  const authService: IAuthService = await container.getAsync(serviceIdentifiers.authService);
  const result = await authService.confirmUser(searchParams.confirmation_id);

  return (
    <>
      <p className="text-md mb-1 mt-0">
        {result
          ? 'Your account has been confirmed. You can now sign in into your account.'
          : 'Your account has already been confirmed.'}
      </p>
      <Link className="text-blue-500 underline cursor-pointer text-md" href="/auth/sign-in">
        Sign in
      </Link>
    </>
  );
}
