import { UserType } from '@/backend/definitions';

type SignUpInvidualInput = {
  user_type: UserType.individual;
  first_name: string;
  last_name: string;
  identification_number: string;
  address: string;
  contact_email: string;
  contact_phone: string;
};

type SignUpLegalEntityInput = {
  user_type: UserType.legalEntity;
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
  user_type: UserType;
  created_at: Date;
  updated_at?: Date;
  is_deleted: boolean;
};

export interface IAuthService {
  signUp(input: SignUpUserCompleteInput): Promise<void>;
  requestPasswordReset(userId: string): Promise<void>;
  deleteUser(): Promise<void>;
}
