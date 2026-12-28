import { z } from 'zod';
import { ReactAuthClient } from 'better-auth/react';

export type AuthClient = ReactAuthClient<{ baseURL: string }>;

export const signUpIndividualDetailsFormSchema = z.object({
  first_name: z.string('errorIncorrectFirstName').min(1).max(50),
  last_name: z.string('errorIncorrectLastName').min(1).max(50),
  identification_number: z.string('errorIncorrectIdentificationNumber').min(1).max(50),
  address: z.string('errorIncorrectAddress').min(1).max(200),
  contact_email: z.email('errorIncorrectContactEmail').max(50),
  contact_phone: z.string('errorIncorrectContactPhone').regex(/^\+?\d{9,19}$/),
});

export const signUpLegalEntityDetailsFormSchema = z.object({
  name: z.string('errorIncorrectName').min(1).max(100),
  identification_number: z.string('errorIncorrectIdentificationNumber').min(1).max(50),
  address: z.string('errorIncorrectAddress').min(1).max(200),
  contact_email: z.email('errorIncorrectContactEmail').max(50),
  contact_phone: z.string('errorIncorrectContactPhone').regex(/^\+?\d{9,19}$/),
});

export type SignUpIndividualDetailsFormSchema = z.infer<typeof signUpIndividualDetailsFormSchema>;
export type SignUpLegalEntityDetailsFormSchema = z.infer<typeof signUpLegalEntityDetailsFormSchema>;
