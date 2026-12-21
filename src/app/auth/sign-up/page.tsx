import type { Metadata } from 'next';
import SignUpForm from './_ui/sign-up-form';

export const metadata: Metadata = {
  title: 'Sign Up',
  description: 'Sign up form',
};

export default function Page() {
  return <SignUpForm />;
}
