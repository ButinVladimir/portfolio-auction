'use client';

import { Activity, useState } from 'react';
import {
  SignUpAccountDetailsFormSchema,
  SignUpFormSchema,
  signUpFormSteps,
  SignUpFormSteps,
  SignUpIndividualDetailsFormSchema,
  SignUpLegalEntityDetailsFormSchema,
  SignUpSelectAccountTypeFormInputSchema,
} from '../_lib/definitions';
import { AccountType } from '@/backend/definitions';
import SignUpFormSelectAccountTypeStep from './sign-up-form-select-account-type-step';
import SignUpFormIndividualDetailsStep from './sign-up-form-individual-details-step';
import SignUpFormLegalEntityDetailsStep from './sign-up-form-legal-entity-details-step';
import SignUpFormAccountDetailsStep from './sign-up-form-account-details-step';
import { signUp } from '../_actions/sign-up-action';

export default function SignUpForm() {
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

    if (selectAccountTypeStepValues.account_type === AccountType.individual) {
      formData = {
        ...data,
        account_type: AccountType.individual,
        ...individualDetailsStepValues,
      };
    } else {
      formData = {
        ...data,
        account_type: AccountType.legalEntity,
        ...legalEntityDetailsStepValues,
      };
    }

    return await signUp(formData);
  };

  return (
    <div className="flex flex-col gap-2 w-full rounded-md border border-gray-500 p-4 outline-1 outline-gray-100">
      <h3 className="text-2xl text-gray-950 mb-2">Sign Up</h3>

      <Activity mode={step === SignUpFormSteps.selectAccountType ? 'visible' : 'hidden'}>
        <SignUpFormSelectAccountTypeStep
          defaultValues={selectAccountTypeStepValues}
          onSubmit={handleGoNextAtSelectAccountType}
        />
      </Activity>

      <Activity
        mode={
          step === SignUpFormSteps.profileDetails &&
          selectAccountTypeStepValues.account_type === AccountType.individual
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
          selectAccountTypeStepValues.account_type === AccountType.legalEntity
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
