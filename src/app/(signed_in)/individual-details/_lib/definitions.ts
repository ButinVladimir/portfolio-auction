import { IndividualDetailsFormSchema } from '@/app/_lib/definitions';

export type IndividualDetailsFormResponse =
  | {
      message?: string;
      errors?: {
        [key in keyof IndividualDetailsFormSchema]?: string[];
      };
    }
  | undefined;
