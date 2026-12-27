'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import authClient from '@/app/_lib/auth-client';
import Loader from '@/app/_ui/loader';
import { ChangePasswordFormSchema, changePasswordFormSchema } from '../_lib/definitions';

interface IChangePasswordFormProps {
  token: string;
}

export default function ChangePasswordForm(props: IChangePasswordFormProps) {
  const { push } = useRouter();
  const { token } = props;

  const form = useForm<ChangePasswordFormSchema>({
    resolver: zodResolver(changePasswordFormSchema),
    mode: 'onTouched',
    defaultValues: {
      password: '',
      confirm_password: '',
    },
  });

  const errors = form.formState.errors;

  const handleSubmit = form.handleSubmit(async (data) => {
    const signInResult = await authClient.resetPassword({
      token,
      newPassword: data.password,
      fetchOptions: {
        onSuccess: () => {
          push('/auth/reset-password/completed');
        },
      },
    });

    if (signInResult.error?.message) {
      form.setError('root', { message: signInResult.error.message });
    }
  });

  return (
    <form className="contents" onSubmit={handleSubmit} noValidate>
      <h3 className="text-2xl text-gray-950 mb-2">Reset password</h3>
      <fieldset className="flex flex-col gap-1">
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
        <Link href="/auth/sign-in" className="text-blue-500 underline cursor-pointer text-md">
          Sign in
        </Link>

        <button
          type="submit"
          disabled={!form.formState.isValid || form.formState.isSubmitting}
          className="flex justify-center items-center rounded-sm bg-blue-500 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-md"
        >
          {form.formState.isSubmitting ? <Loader /> : 'Reset password'}
        </button>
      </div>
    </form>
  );
}
