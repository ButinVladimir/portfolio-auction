import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Password Reset Requested',
  description: 'Password reset requested message',
};

export default async function Page() {
  return (
    <>
      <p className="text-md mb-1 mt-0">
        Request to reset a password for your account has been created. To reset your password,
        please visit the link from email.
      </p>
      <Link href="/auth/sign-in" className="text-blue-500 underline cursor-pointer text-md">
        Sign in
      </Link>
    </>
  );
}
