import type { Metadata } from 'next';
import ResetPasswordForm from './ui/reset-password-form';

export const metadata: Metadata = {
  title: 'Reset password',
  description: 'Reset password form',
};

export default function Page() {
  return <ResetPasswordForm />;
}
