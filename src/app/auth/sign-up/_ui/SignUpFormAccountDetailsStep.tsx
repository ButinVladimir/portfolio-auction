'use client';

import { useForm } from 'react-hook-form';
import {
  Form,
  Fieldset,
  Label,
  Input,
  FieldError,
  Button,
  TextField,
  toast,
  Spinner,
} from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  signUpAccountDetailsFormSchema,
  SignUpAccountDetailsFormSchema,
  SignUpFormResponse,
} from '../_lib/definitions';
import Loader from '@/app/_ui/loader';

interface SignUpFormAccountDetailsStepProps {
  defaultValues: SignUpAccountDetailsFormSchema;
  onSubmit: (data: SignUpAccountDetailsFormSchema) => Promise<SignUpFormResponse>;
  onGoBack: (data: SignUpAccountDetailsFormSchema) => void;
}

export default function SignUpFormAccountDetailsStep(props: SignUpFormAccountDetailsStepProps) {
  const { defaultValues, onSubmit, onGoBack } = props;

  const form = useForm<SignUpAccountDetailsFormSchema>({
    resolver: zodResolver(signUpAccountDetailsFormSchema),
    mode: 'onTouched',
    defaultValues,
  });

  const errors = form.formState.errors;

  const handleGoBack = () => {
    onGoBack(form.getValues());
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    const result = await onSubmit(data);

    if (result.message) {
      form.setError('root', { message: result.message });
    }

    if (result.errors) {
      for (const [field, messages] of Object.entries(result.errors)) {
        if (!messages || messages.length === 0) {
          continue;
        }

        form.setError(field as keyof SignUpAccountDetailsFormSchema, {
          type: 'value',
          message: messages[0],
        });
      }
    }
  });

  return (
    <form className="contents" onSubmit={handleSubmit} noValidate>
      <h4 className="text-xl text-gray-950 mb-2">Account details</h4>
      <fieldset className="flex flex-col gap-1">
        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="user-email">
            Account email
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            type="email"
            id="user-email"
            {...form.register('user_email')}
          />
          <p className="text-xs text-red-600">{errors.user_email?.message}</p>
        </div>

        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="user-email">
            Password
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            type="password"
            id="password"
            {...form.register('password')}
          />
          <p className="text-xs text-red-600">{errors.password?.message}</p>
        </div>

        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="user-email">
            Confirm password
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            type="password"
            id="confirm-password"
            {...form.register('confirm_password')}
          />
          <p className="text-xs text-red-600">{errors.confirm_password?.message}</p>
        </div>
      </fieldset>

      {errors.root && <p className="text-sm text-red-600">{errors.root.message}</p>}

      <div className="flex flex-row gap-4 justify-end items-center mt-2">
        <button
          type="button"
          className="flex justify-center items-center rounded-sm border border-blue-500 text-blue-500 py-2 px-4 cursor-pointer text-md"
          onClick={handleGoBack}
        >
          Back
        </button>

        <button
          type="submit"
          disabled={!form.formState.isValid || form.formState.isSubmitting}
          className="flex justify-center items-center rounded-sm bg-blue-500 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-md"
        >
          {form.formState.isSubmitting ? <Loader /> : 'Sign up'}
        </button>
      </div>
    </form>
  );
}
