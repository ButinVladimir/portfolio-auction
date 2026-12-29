import { LegalEntityDetailsFormSchema } from '@/app/_lib/definitions';

export interface ILegalEntityService {
  getLegalEntityByUserId(userId: string): Promise<LegalEntityDetailsFormSchema | undefined>;
  updateLegalEntityByUserId(userId: string, input: LegalEntityDetailsFormSchema): Promise<boolean>;
}
