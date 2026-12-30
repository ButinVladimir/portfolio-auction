'server only';

import { Auth } from 'better-auth';
import { io } from 'next/cache';
import { headers } from 'next/headers';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { User } from '@/backend/services/auth';

export default async function getUser(): Promise<User | undefined> {
  const auth = await container.getAsync<Auth>(serviceIdentifiers.auth);
  await io();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user as User | undefined;

  return user;
}
