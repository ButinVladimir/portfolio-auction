import { z } from 'zod';
import { AccountType } from '@/backend/definitions';

export enum SignUpFormSteps {
  selectAccountType = 'selectAccountType',
  profileDetails = 'profileDetails',
  accountDetails = 'accountDetails',
}

export const signUpFormSteps = [
  SignUpFormSteps.selectAccountType,
  SignUpFormSteps.profileDetails,
  SignUpFormSteps.accountDetails,
];

export const signUpSelectAccountTypeFormSchema = z.object({
  account_type: z.enum([AccountType.individual, AccountType.legalEntity], {
    message: 'Account type is incorrect',
  }),
});

export type SignUpSelectAccountTypeFormSchema = z.input<typeof signUpSelectAccountTypeFormSchema>;

export type SignUpSelectAccountTypeFormInputSchema = z.input<
  ReturnType<typeof signUpSelectAccountTypeFormSchema.partial>
>;

export const signUpIndividualDetailsFormSchema = z.object({
  first_name: z.string({ message: 'First name is incorrect' }).min(1).max(50),
  last_name: z.string({ message: 'Last name is incorrect' }).min(1).max(50),
  identification_number: z.string({ message: 'Identification number is incorrect' }).min(1).max(50),
  address: z.string({ message: 'Address is incorrect' }).min(1).max(200),
  contact_email: z.email({ message: 'Contact email is incorrect' }).max(50),
  contact_phone: z.string({ message: 'Contact phone is incorrect' }).regex(/^\+?\d{9,19}$/),
});

export const signUpLegalEntityDetailsFormSchema = z.object({
  name: z.string({ message: 'Name is incorrect' }).min(1).max(100),
  identification_number: z.string({ message: 'Identification number is incorrect' }).min(1).max(50),
  address: z.string({ message: 'Address is incorrect' }).min(1).max(200),
  contact_email: z.email({ message: 'Contact email is incorrect' }).max(50),
  contact_phone: z.string({ message: 'Contact phone is incorrect' }).regex(/^\+?\d{9,19}$/),
});

export type SignUpIndividualDetailsFormSchema = z.infer<typeof signUpIndividualDetailsFormSchema>;
export type SignUpLegalEntityDetailsFormSchema = z.infer<typeof signUpLegalEntityDetailsFormSchema>;

export const signUpAccountDetailsFormSchema = z
  .object({
    user_email: z.string('Email is incorrect').max(50),
    password: z.string('Password is incorrect').min(1).max(50),
    confirm_password: z.string(),
  })
  .refine(
    ({ password, confirm_password }) => {
      return password === confirm_password;
    },
    {
      path: ['confirm_password'],
      error: "Passwords don't match",
    }
  );

export type SignUpAccountDetailsFormSchema = z.infer<typeof signUpAccountDetailsFormSchema>;

export const signUpFormSchema = z
  .discriminatedUnion('account_type', [
    signUpIndividualDetailsFormSchema.extend(
      z.object({ account_type: z.literal(AccountType.individual) }).shape
    ),
    signUpLegalEntityDetailsFormSchema.extend(
      z.object({ account_type: z.literal(AccountType.legalEntity) }).shape
    ),
  ])
  .and(signUpAccountDetailsFormSchema);

export type SignUpFormSchema = z.infer<typeof signUpFormSchema>;

export type SignUpFormResponse = {
  message?: string;
  errors?: {
    [key in keyof SignUpFormSchema]?: string[];
  };
};
