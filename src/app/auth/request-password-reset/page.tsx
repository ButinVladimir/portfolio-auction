import type { Metadata } from 'next';
import RequestPasswordResetForm from './_ui/RequestPasswordResetForm';

export const metadata: Metadata = {
  title: 'Request Password Reset',
  description: 'Request password reset form',
};

export default function Page() {
  return (
    <div className="flex flex-col gap-2 w-full rounded-md border border-gray-500 p-4 outline-1 outline-gray-100">
      <RequestPasswordResetForm />
    </div>
  );
}
