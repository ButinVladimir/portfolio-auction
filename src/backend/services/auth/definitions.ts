import { AccountType } from '@/backend/definitions';

type SignUpInvidualInput = {
  account_type: AccountType.individual;
  first_name: string;
  last_name: string;
  identification_number: string;
  address: string;
  contact_email: string;
  contact_phone: string;
};

type SignUpLegalEntityInput = {
  account_type: AccountType.legalEntity;
  name: string;
  identification_number: string;
  address: string;
  contact_email: string;
  contact_phone: string;
};

type SignUpUserInput = {
  user_email: string;
  password: string;
};

export type SignUpUserCompleteInput = SignUpUserInput &
  (SignUpInvidualInput | SignUpLegalEntityInput);

export type SignInUserInput = {
  email: string;
  password: string;
};

export type User = {
  id: string;
  email: string;
  createdAt: Date;
  updatedAt?: Date;
  signedInAt?: Date;
} & (
  | {
      accountType: AccountType.individual;
      individualId: string;
    }
  | {
      accountType: AccountType.legalEntity;
      legalEntityId: string;
    }
);

export type ResetPasswordRequest = {
  id: string;
  userId: string;
  expirationDate: Date;
  isUsed: boolean;
};

export interface IAuthService {
  getUserByEmail(email: string): Promise<User | undefined>;
  signUp(input: SignUpUserCompleteInput): Promise<string>;
  signIn(input: SignInUserInput): Promise<User | undefined>;
  confirmUser(confirmationId: string): Promise<boolean>;
  requestPasswordReset(userId: string): Promise<string>;
  getResetPasswordRequestById(id: string): Promise<ResetPasswordRequest | undefined>;
  changePassword(request: ResetPasswordRequest, newPassword: string): Promise<boolean>;
}
