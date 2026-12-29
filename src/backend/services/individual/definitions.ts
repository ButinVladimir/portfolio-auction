import { IndividualDetailsFormSchema } from '@/app/_lib/definitions';

export interface IIndividualService {
  getIndividualByUserId(userId: string): Promise<IndividualDetailsFormSchema | undefined>;
  updateIndividualByUserId(userId: string, input: IndividualDetailsFormSchema): Promise<boolean>;
}
