import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Sign Up Completed',
  description: 'Sign up completed message',
};

interface AuthSignUpCompletedPageProps {
  searchParams?: Promise<{ confirmation_id?: string }>;
}

export default async function Page(props: AuthSignUpCompletedPageProps) {
  const searchParams = await props?.searchParams;

  if (!searchParams?.confirmation_id) {
    return <p className="text-md mb-1 mt-0">Page URL is not correct</p>;
  }

  const query = new URLSearchParams(searchParams);
  const url = `${process.env.BASE_URL!}/auth/confirm?${query}`;

  return (
    <>
      <p className="text-md mb-1 mt-0">
        Your account has been created. To confirm that you have created your account, please click
        link below or copy it into your browser address bar:
      </p>
      <Link className="text-blue-500 underline cursor-pointer text-md" href={url}>
        {url}
      </Link>
    </>
  );
}
