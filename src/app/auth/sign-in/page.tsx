import type { Metadata } from 'next';
import SignInForm from './_ui/SignInForm';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in form',
};

export default function Page() {
  return (
    <div className="flex flex-col gap-2 w-full rounded-md border border-gray-500 p-4 outline-1 outline-gray-100">
      <SignInForm />
    </div>
  );
}
