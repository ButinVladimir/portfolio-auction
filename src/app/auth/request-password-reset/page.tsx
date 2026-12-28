import type { Metadata } from 'next';
import RequestPasswordResetForm from './_ui/RequestPasswordResetForm';

export const metadata: Metadata = {
  title: 'Request Password Reset',
  description: 'Request password reset form',
};

export const instant = false;

export default function Page() {
  return <RequestPasswordResetForm />;
}
