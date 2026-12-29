import { LegalEntityDetailsFormSchema } from '@/app/_lib/definitions';

export type LegalEntityDetailsFormResponse =
  | {
      message?: string;
      errors?: {
        [key in keyof LegalEntityDetailsFormSchema]?: string[];
      };
    }
  | undefined;
