import type { Metadata } from 'next';
import SignUpForm from './ui/sign-up-form';

export const metadata: Metadata = {
  title: 'Registration',
  description: 'Registration form',
};

export default function Page() {
  return <SignUpForm />;
}
