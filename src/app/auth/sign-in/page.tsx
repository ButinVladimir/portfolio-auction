import type { Metadata } from 'next';
import SignInForm from './_ui/SignInForm';

export const metadata: Metadata = {
  title: 'Sign In',
  description: 'Sign in form',
};

export const instant = false;

export default function Page() {
  return <SignInForm />;
}
