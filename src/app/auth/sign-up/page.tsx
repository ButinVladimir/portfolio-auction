import type { Metadata } from 'next';
import SignUpForm from './_ui/SignUpForm';

export const metadata: Metadata = {
  title: 'Sign Up',
  description: 'Sign up form',
};

export const instant = false;

export default function Page() {
  return <SignUpForm />;
}
