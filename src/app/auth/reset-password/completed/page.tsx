import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Password Change completed',
  description: 'Password change completed message',
};

export default async function Page() {
  return (
    <>
      <p className="text-md mb-1 mt-0">
        Password has been changed. Now you need to sign in using new password. Please return to sign
        in page:
      </p>
      <Link className="text-blue-500 underline cursor-pointer text-md" href={'/auth/sign-in'}>
        Sign in
      </Link>
    </>
  );
}
