import { Auth } from 'better-auth';
import { toNextJsHandler } from 'better-auth/next-js';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';

const auth = await container.getAsync<Auth>(serviceIdentifiers.authConfig);

export const { POST, GET } = toNextJsHandler(auth);
