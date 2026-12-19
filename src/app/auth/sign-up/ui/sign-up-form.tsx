'use client';

import Link from 'next/link';
import { useActionState } from 'react';
import { signUp, SignUpFormState } from '../actions/sign-up-action';
import Loader from '@/app/ui/loader';

const initialState: SignUpFormState = {
  prevValues: new FormData(),
};

export default function SignUpForm() {
  const [formState, formAction, isPending] = useActionState<SignUpFormState, FormData>(
    signUp,
    initialState
  );

  return (
    <form action={formAction}>
      <div className="flex flex-col gap-2 w-full rounded-md border border-gray-500 p-4 outline-1 outline-gray-100">
        <h4 className="text-2xl text-gray-950 mb-2">Sign Up</h4>
        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="email-input">
            Email
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-sm outline-1 outline-gray-100 placeholder:text-gray-500"
            id="email-input"
            type="email"
            name="email"
            min={1}
            required
            defaultValue={(formState.prevValues.get('email') as string) || ''}
          />
          {formState.errors?.email &&
            formState.errors.email.length > 0 &&
            formState.errors.email.map((error, index) => (
              <p key={`${error}-${index}`} className="text-sm text-red-600">
                {error}
              </p>
            ))}
        </div>

        <div>
          <label className="text-sm text-gray-700" htmlFor="password-input">
            Password
          </label>
          <input
            className="block w-full rounded-md border border-gray-500 py-2 px-4 text-sm outline-1 outline-gray-100 placeholder:text-gray-500"
            id="password-input"
            type="password"
            name="password"
            min={1}
            required
          />
          {formState.errors?.password &&
            formState.errors.password.length > 0 &&
            formState.errors.password.map((error, index) => (
              <p key={`${error}-${index}`} className="text-sm text-red-600">
                {error}
              </p>
            ))}
        </div>

        <div>
          <label className="text-sm text-gray-700" htmlFor="confirm-password-input">
            Confirm password
          </label>
          <input
            className="block w-full rounded-md border border-gray-500 py-2 px-4 text-sm outline-1 outline-gray-100 placeholder:text-gray-500"
            id="confirm-password-input"
            type="password"
            name="confirmPassword"
            min={1}
            required
          />
          {formState.errors?.confirmPassword &&
            formState.errors.confirmPassword.length > 0 &&
            formState.errors.confirmPassword.map((error, index) => (
              <p key={`${error}-${index}`} className="text-sm text-red-600">
                {error}
              </p>
            ))}
        </div>

        {formState.message && <p className="text-sm text-red-600">{formState.message}</p>}

        <div className="flex flex-row gap-4 justify-end items-center mt-2">
          <Link href="/login" className="text-blue-500 underline cursor-pointer">
            Login
          </Link>
          <button
            type="submit"
            disabled={isPending}
            className="flex justify-center items-center rounded-sm bg-blue-500 w-48 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? <Loader /> : 'Create new account'}
          </button>
        </div>
      </div>
    </form>
  );
}
