'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { AccountType } from '@/backend/definitions';
import {
  SignUpSelectAccountTypeFormInputSchema,
  SignUpSelectAccountTypeFormSchema,
  signUpSelectAccountTypeFormSchema,
} from '../_lib/definitions';

interface SignUpFormSelectAccountTypeStepProps {
  defaultValues: SignUpSelectAccountTypeFormInputSchema;
  onSubmit: (data: SignUpSelectAccountTypeFormInputSchema) => void;
}

export default function SignUpFormSelectAccountTypeStep(
  props: SignUpFormSelectAccountTypeStepProps
) {
  const { defaultValues, onSubmit } = props;

  const form = useForm<SignUpSelectAccountTypeFormSchema>({
    resolver: zodResolver(signUpSelectAccountTypeFormSchema),
    mode: 'onTouched',
    defaultValues,
  });

  const errors = form.formState.errors;

  return (
    <form className="contents" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <h4 className="text-xl text-gray-950 mb-2">Select an account type</h4>
      <fieldset className="flex flex-col gap-0.5">
        <label className="text-md text-gray-700 flex flex-row items-center">
          <input
            className="mr-2"
            type="radio"
            value={AccountType.individual}
            {...form.register('account_type')}
          />
          Individual
        </label>

        <label className="text-md text-gray-700 flex flex-row items-center">
          <input
            className="mr-2"
            type="radio"
            value={AccountType.legalEntity}
            {...form.register('account_type')}
          />
          Legal entity
        </label>
        <p className="text-xs text-red-600">{errors.account_type?.message}</p>
      </fieldset>

      <div className="flex flex-row gap-4 justify-end items-center mt-2">
        <Link href="/auth/sign-in" className="text-blue-500 underline cursor-pointer text-md">
          Sign in
        </Link>

        <button
          type="submit"
          disabled={!form.formState.isValid}
          className="flex justify-center items-center rounded-sm bg-blue-500 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-md"
        >
          Next
        </button>
      </div>
    </form>
  );
}
