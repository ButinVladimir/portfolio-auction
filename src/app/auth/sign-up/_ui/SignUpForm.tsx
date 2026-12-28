'use client';

import { Activity, useState } from 'react';
import { Typography } from '@heroui/react';
import { useTranslations } from 'next-intl';
import { UserType } from '@/backend/definitions';
import {
  SignUpIndividualDetailsFormSchema,
  SignUpLegalEntityDetailsFormSchema,
} from '@/app/_lib/definitions';
import {
  SignUpAccountDetailsFormSchema,
  SignUpFormSchema,
  signUpFormSteps,
  SignUpFormSteps,
  SignUpSelectAccountTypeFormInputSchema,
} from '../_lib/definitions';
import SignUpFormSelectAccountTypeStep from './SignUpFormSelectAccountTypeStep';
import SignUpFormIndividualDetailsStep from './SignUpFormIndividualDetailsStep';
import SignUpFormLegalEntityDetailsStep from './SignUpFormLegalEntityDetailsStep';
import SignUpFormAccountDetailsStep from './SignUpFormAccountDetailsStep';
import { signUp } from '../_actions/sign-up-action';

export default function SignUpForm() {
  const t = useTranslations('SignUpPage');
  const [stepIndex, setStepIndex] = useState(0);
  const [selectAccountTypeStepValues, setSelectAccountTypeStepValues] =
    useState<SignUpSelectAccountTypeFormInputSchema>({
      account_type: undefined,
    });
  const [individualDetailsStepValues, setIndividualDetailsStepValues] =
    useState<SignUpIndividualDetailsFormSchema>({
      first_name: '',
      last_name: '',
      identification_number: '',
      address: '',
      contact_email: '',
      contact_phone: '',
    });
  const [legalEntityDetailsStepValues, setLegalEntityDetailsStepValues] =
    useState<SignUpLegalEntityDetailsFormSchema>({
      name: '',
      identification_number: '',
      address: '',
      contact_email: '',
      contact_phone: '',
    });
  const [accountDetailsStepValues, setAccountDetailsStepValues] =
    useState<SignUpAccountDetailsFormSchema>({
      user_email: '',
      password: '',
      confirm_password: '',
    });

  const step = signUpFormSteps[stepIndex];

  const setPrevStep = () => setStepIndex((index) => Math.max(index - 1, 0));
  const setNextStep = () =>
    setStepIndex((index) => Math.min(index + 1, signUpFormSteps.length - 1));

  const handleGoNextAtSelectAccountType = (data: SignUpSelectAccountTypeFormInputSchema) => {
    setSelectAccountTypeStepValues(data);
    setStepIndex((index) => Math.min(index + 1, signUpFormSteps.length - 1));
  };

  const handleGoBackAtIndividualDetails = (data: SignUpIndividualDetailsFormSchema) => {
    setIndividualDetailsStepValues(data);
    setPrevStep();
  };

  const handleGoNextAtIndividualDetails = (data: SignUpIndividualDetailsFormSchema) => {
    setIndividualDetailsStepValues(data);
    setNextStep();
  };

  const handleGoBackAtLegalEntityDetails = (data: SignUpLegalEntityDetailsFormSchema) => {
    setLegalEntityDetailsStepValues(data);
    setPrevStep();
  };

  const handleGoNextAtLegalEntityDetails = (data: SignUpLegalEntityDetailsFormSchema) => {
    setLegalEntityDetailsStepValues(data);
    setNextStep();
  };

  const handleGoBackAtAccountDetails = (data: SignUpAccountDetailsFormSchema) => {
    setAccountDetailsStepValues(data);
    setPrevStep();
  };

  const handleGoNextAtAccountDetails = async (data: SignUpAccountDetailsFormSchema) => {
    setAccountDetailsStepValues(data);

    let formData: SignUpFormSchema;

    if (selectAccountTypeStepValues.account_type === UserType.individual) {
      formData = {
        ...data,
        account_type: UserType.individual,
        ...individualDetailsStepValues,
      };
    } else {
      formData = {
        ...data,
        account_type: UserType.legalEntity,
        ...legalEntityDetailsStepValues,
      };
    }

    return await signUp(formData);
  };

  return (
    <div>
      <Typography type="h3">{t('title')}</Typography>

      <Activity mode={step === SignUpFormSteps.selectAccountType ? 'visible' : 'hidden'}>
        <SignUpFormSelectAccountTypeStep
          defaultValues={selectAccountTypeStepValues}
          onSubmit={handleGoNextAtSelectAccountType}
        />
      </Activity>

      <Activity
        mode={
          step === SignUpFormSteps.profileDetails &&
          selectAccountTypeStepValues.account_type === UserType.individual
            ? 'visible'
            : 'hidden'
        }
      >
        <SignUpFormIndividualDetailsStep
          defaultValues={individualDetailsStepValues}
          onGoBack={handleGoBackAtIndividualDetails}
          onSubmit={handleGoNextAtIndividualDetails}
        />
      </Activity>

      <Activity
        mode={
          step === SignUpFormSteps.profileDetails &&
          selectAccountTypeStepValues.account_type === UserType.legalEntity
            ? 'visible'
            : 'hidden'
        }
      >
        <SignUpFormLegalEntityDetailsStep
          defaultValues={legalEntityDetailsStepValues}
          onGoBack={handleGoBackAtLegalEntityDetails}
          onSubmit={handleGoNextAtLegalEntityDetails}
        />
      </Activity>

      <Activity mode={step === SignUpFormSteps.accountDetails ? 'visible' : 'hidden'}>
        <SignUpFormAccountDetailsStep
          defaultValues={accountDetailsStepValues}
          onGoBack={handleGoBackAtAccountDetails}
          onSubmit={handleGoNextAtAccountDetails}
        />
      </Activity>
    </div>
  );
}
