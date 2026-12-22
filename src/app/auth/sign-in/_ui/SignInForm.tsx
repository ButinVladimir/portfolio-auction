'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import Loader from '@/app/ui/loader';
import { SignInFormSchema, signInFormSchema } from '../_lib/definitions';
import { signIn } from '../_actions/sign-in';

export default function SignInForm() {
  const form = useForm<SignInFormSchema>({
    resolver: zodResolver(signInFormSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const errors = form.formState.errors;

  const handleSubmit = form.handleSubmit(async (data) => {
    const result = await signIn(data);

    if (result.message) {
      form.setError('root', { message: result.message });
    }

    if (result.errors) {
      for (const [field, messages] of Object.entries(result.errors)) {
        if (!messages || messages.length === 0) {
          continue;
        }

        form.setError(field as keyof SignInFormSchema, {
          type: 'value',
          message: messages[0],
        });
      }
    }
  });

  return (
    <form className="contents" onSubmit={handleSubmit} noValidate>
      <h3 className="text-2xl text-gray-950 mb-2">Sign in</h3>
      <fieldset className="flex flex-col gap-1">
        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="email">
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

        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="password">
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
      </fieldset>

      {errors.root && <p className="text-sm text-red-600">{errors.root.message}</p>}

      <div className="flex flex-row gap-4 justify-end items-center mt-2">
        <Link href="/auth/sign-up" className="text-blue-500 underline cursor-pointer text-md">
          Sign up
        </Link>

        <Link
          href="/auth/request-password-reset"
          className="text-blue-500 underline cursor-pointer text-md"
        >
          Reset password
        </Link>

        <button
          type="submit"
          disabled={!form.formState.isValid || form.formState.isSubmitting}
          className="flex justify-center items-center rounded-sm bg-blue-500 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-md"
        >
          {form.formState.isSubmitting ? <Loader /> : 'Sign in'}
        </button>
      </div>
    </form>
  );
}
