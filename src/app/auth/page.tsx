import type { Metadata } from 'next';
import LoginForm from './ui/login-form';

export const metadata: Metadata = {
  title: 'Login',
  description: 'Login form',
};

export default function Page() {
  return <LoginForm />;
}
