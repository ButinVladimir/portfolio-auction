import { Typography } from '@heroui/react';
import { redirect } from 'next/navigation';
import getUser from '@/app/_lib/get-user';

export default async function WelcomePage() {
  const user = await getUser();

  if (!user) {
    redirect('/auth/sign-in');
  }

  return <Typography type="body">Welcome!</Typography>;
}
