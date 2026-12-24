import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sign Up Completed',
  description: 'Sign up completed message',
};

export default async function Page() {
  return (
    <>
      <p className="text-md mb-1 mt-0">
        Your account has been created. To confirm that you have created your account, please visit
        the link from email.
      </p>
      <Link href="/auth/sign-in" className="text-blue-500 underline cursor-pointer text-md">
        Sign in
      </Link>
    </>
  );
}
