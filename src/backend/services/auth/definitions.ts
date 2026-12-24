import { UserType } from '@/backend/definitions';

type SignUpInvidualInput = {
  account_type: UserType.individual;
  first_name: string;
  last_name: string;
  identification_number: string;
  address: string;
  contact_email: string;
  contact_phone: string;
};

type SignUpLegalEntityInput = {
  account_type: UserType.legalEntity;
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
  userType: UserType;
  createdAt: Date;
  updatedAt?: Date;
};

export type ChangePasswordRequest = {
  id: string;
  userId: string;
  expirationDate: Date;
  isUsed: boolean;
};

export interface IAuthService {
  signUp(input: SignUpUserCompleteInput): Promise<void>;
  requestPasswordReset(userId: string): Promise<void>;
}
