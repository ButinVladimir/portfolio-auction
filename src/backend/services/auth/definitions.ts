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

export interface IAuthService {
  getUserByEmail(email: string): Promise<User | undefined>;
  signUp(input: SignUpUserInput): Promise<string>;
  confirmUser(confirmationId: string): Promise<boolean>;
}
