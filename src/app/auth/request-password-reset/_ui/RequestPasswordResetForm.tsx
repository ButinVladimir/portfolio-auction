'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import Loader from '@/app/_ui/loader';
import {
  RequestPasswordResetFormSchema,
  requestPasswordResetFormSchema,
} from '../_lib/definitions';
import { requestPasswordChange } from '../_actions/request-password-reset';

export default function RequestPasswordResetForm() {
  const form = useForm<RequestPasswordResetFormSchema>({
    resolver: zodResolver(requestPasswordResetFormSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
    },
  });

  const errors = form.formState.errors;

  const handleSubmit = form.handleSubmit(async (data) => {
    const result = await requestPasswordChange(data);

    if (result.message) {
      form.setError('root', { message: result.message });
    }

    if (result.errors) {
      for (const [field, messages] of Object.entries(result.errors)) {
        if (!messages || messages.length === 0) {
          continue;
        }

        form.setError(field as keyof RequestPasswordResetFormSchema, {
          type: 'value',
          message: messages[0],
        });
      }
    }
  });

  return (
    <form className="contents" onSubmit={handleSubmit} noValidate>
      <h3 className="text-2xl text-gray-950 mb-2">Request password change</h3>
      <fieldset className="flex flex-col gap-1">
        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="user-email">
            Account email
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            type="email"
            id="email"
            {...form.register('email')}
          />
          <p className="text-xs text-red-600">{errors.email?.message}</p>
        </div>
      </fieldset>

      {errors.root && <p className="text-sm text-red-600">{errors.root.message}</p>}

      <div className="flex flex-row gap-4 justify-end items-center mt-2">
        <Link href="/auth/sign-in" className="text-blue-500 underline cursor-pointer text-md">
          Sign in
        </Link>

        <button
          type="submit"
          disabled={!form.formState.isValid || form.formState.isSubmitting}
          className="flex justify-center items-center rounded-sm bg-blue-500 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-md"
        >
          {form.formState.isSubmitting ? <Loader /> : 'Request password change'}
        </button>
      </div>
    </form>
  );
}
