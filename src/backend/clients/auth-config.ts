import { Pool } from 'pg';
import { APIError, betterAuth } from 'better-auth';
import { User } from '../services/auth';

export async function makeAuthConfig(pool: Pool) {
  return betterAuth({
    database: pool,
    databaseHooks: {
      session: {
        create: {
          async before(session, context) {
            const user = (await context?.context?.internalAdapter.findUserById(
              session.userId
            )) as unknown as User | undefined;

            if (user?.is_deleted) {
              throw APIError.from('UNAUTHORIZED', {
                message: 'Invalid email or password',
                code: 'INVALID_EMAIL_OR_PASSWORD',
              });
            }
          },
        },
      },
    },
    user: {
      changeEmail: {
        enabled: true,
        updateEmailWithoutVerification: true,
      },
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
      validateUserInfo(data) {
        if (data.user.is_deleted) {
          return {
            error: 'user_is_deleted',
            errorDescription: 'User is deleted',
          };
        }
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
  User "${user.email}" has signed up.\n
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
  Verification link has been sent for user ${user.email}.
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
