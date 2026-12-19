'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { signUp, SignUpFormState } from '../actions/sign-up-action';
import Loader from '@/app/ui/loader';
import { SignUpFormStep } from '../lib/definitions';

const initialState: SignUpFormState = {
  prevValues: new FormData(),
};

interface SignUpFormProps {
  step: SignUpFormStep;
}

export default function SignUpForm(props: SignUpFormProps) {
  const { step } = props;
  const [formState, formAction, isPending] = useActionState<SignUpFormState, FormData>(
    signUp,
    initialState
  );

  return (
    <form action={formAction}>
      <div className="flex flex-col gap-2 w-full rounded-md border border-gray-500 p-4 outline-1 outline-gray-100">
        <h3 className="text-2xl text-gray-950 mb-2">Signing Up</h3>
        {
          step === SignUpFormStep.selectAccountType
        }
      </div>
    </form>
  );
}
