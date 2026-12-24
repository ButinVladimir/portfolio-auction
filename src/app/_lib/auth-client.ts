import { createAuthClient } from 'better-auth/react';
import { AuthClient } from './definitions';

const authClient: AuthClient = createAuthClient({
  baseURL: process.env.BETTER_AUTH_URL!,
});

export default authClient;
