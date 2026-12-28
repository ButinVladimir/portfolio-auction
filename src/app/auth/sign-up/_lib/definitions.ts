import { z } from 'zod';
import { UserType } from '@/backend/definitions';
import {
  signUpIndividualDetailsFormSchema,
  signUpLegalEntityDetailsFormSchema,
} from '@/app/_lib/definitions';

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
  account_type: z.enum([UserType.individual, UserType.legalEntity], {
    message: 'errorIncorrectAccountType',
  }),
});

export type SignUpSelectAccountTypeFormSchema = z.input<typeof signUpSelectAccountTypeFormSchema>;

export type SignUpSelectAccountTypeFormInputSchema = z.input<
  ReturnType<typeof signUpSelectAccountTypeFormSchema.partial>
>;

export const signUpAccountDetailsFormSchema = z
  .object({
    user_email: z.email('errorIncorrectEmail').max(50),
    password: z.string('errorIncorrectPassword').min(6).max(50),
    confirm_password: z.string(),
  })
  .refine(
    ({ password, confirm_password }) => {
      return password === confirm_password;
    },
    {
      path: ['confirm_password'],
      error: 'errorPasswordsDoNotMatch',
    }
  );

export type SignUpAccountDetailsFormSchema = z.infer<typeof signUpAccountDetailsFormSchema>;

export const signUpFormSchema = z
  .discriminatedUnion('account_type', [
    signUpIndividualDetailsFormSchema.extend(
      z.object({ account_type: z.literal(UserType.individual) }).shape
    ),
    signUpLegalEntityDetailsFormSchema.extend(
      z.object({ account_type: z.literal(UserType.legalEntity) }).shape
    ),
  ])
  .and(signUpAccountDetailsFormSchema);

export type SignUpFormSchema = z.infer<typeof signUpFormSchema>;

export type SignUpFormResponse = {
  code?: string;
  errors?: {
    [key in keyof SignUpFormSchema]?: string[];
  };
};
export { signUpIndividualDetailsFormSchema };
