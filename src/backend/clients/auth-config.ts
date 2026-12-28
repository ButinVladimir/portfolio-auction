import { Pool } from 'pg';
import { betterAuth } from 'better-auth';

export async function makeAuthConfig(pool: Pool) {
  return betterAuth({
    database: pool,
    user: {
      modelName: 'user',
      fields: {
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        emailVerified: 'email_verified',
      },
      additionalFields: {
        is_deleted: {
          type: 'boolean',
          defaultValue: false,
        },
        user_type: {
          type: 'string',
          required: true,
        },
      },
    },
    account: {
      fields: {
        accessToken: 'access_token',
        accessTokenExpiresAt: 'access_token_expires_at',
        accountId: 'account_id',
        createdAt: 'created_at',
        idToken: 'id_token',
        providerId: 'provider_id',
        refreshToken: 'refresh_token',
        refreshTokenExpiresAt: 'refresh_token_expires_at',
        updatedAt: 'updated_at',
        userId: 'user_id',
      },
    },
    session: {
      fields: {
        expiresAt: 'expires_at',
        createdAt: 'created_at',
        ipAddress: 'ip_address',
        updatedAt: 'updated_at',
        userAgent: 'user_agent',
        userId: 'user_id',
      },
    },
    verification: {
      fields: {
        createdAt: 'created_at',
        expiresAt: 'expires_at',
        updatedAt: 'updated_at',
      },
    },
    emailAndPassword: {
      enabled: true,
      requireEmailVerification: true,
      autoSignIn: false,
      minPasswordLength: 6,
      customSyntheticUser: ({ id, coreFields, additionalFields }) => ({
        id,
        ...coreFields,
        ...additionalFields,
        userExistsAlready: true,
      }),
      sendResetPassword: async ({ user, token, url }) => {
        console.log(`
  --------------------------------------\n
  Reset password link has been sent.
  User "${user.name}" has signed up.\n
  Reset password token is "${token}".
  Reset password URL is "${url}".
  --------------------------------------\n`);
      },
    },
    emailVerification: {
      sendOnSignUp: true,
      autoSignInAfterVerification: false,
      expiresIn: 24 * 3600,
      sendVerificationEmail: async ({ user, token, url }) => {
        console.log(`
  --------------------------------------\n
  Verification link has been sent.
  User "${user.name}" has signed up.\n
  Verification token is "${token}".
  Verification URL is "${url}".
  --------------------------------------\n`);
      },
    },
    trustedOrigins: ['http://localhost:3000'],
    advanced: {
      disableOriginCheck: true,
    },
  });
}
