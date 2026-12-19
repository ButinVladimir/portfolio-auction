'use client';

import Link from 'next/link';
import { SignUpFormState } from '../actions/sign-up-action';
import Loader from '@/app/ui/loader';
import { SignUpFormStep } from '../lib/definitions';

interface SignUpFormFillInAccountInfoStepProps {
  formState: SignUpFormState;
  isPending: boolean;
}

export default function SignUpFormFillInAccountInfoStep(
  props: SignUpFormFillInAccountInfoStepProps
) {
  const { formState, isPending } = props;

  return (
    <>
      <h4 className="text-xl text-gray-950 mb-2">Fill In Profile Info</h4>
      <fieldset className="flex flex-col gap-2 w-full">
        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="email-input">
            Email
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-sm outline-1 outline-gray-100 placeholder:text-gray-500"
            id="email-input"
            type="email"
            name="user_email"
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

        {formState.message && <p className="text-sm text-red-600">{formState.message}</p>}

        <input type="hidden" name="step" value={SignUpFormStep.selectAccountType} />
        <input
          type="hidden"
          name="first-name"
          value={(formState.prevValues.get('account_type') as string) || ''}
        />
        <input
          type="hidden"
          name="first-name"
          value={(formState.prevValues.get('first_name') as string) || ''}
        />
        <input
          type="hidden"
          name="last-name"
          value={(formState.prevValues.get('last_name') as string) || ''}
        />
        <input
          type="hidden"
          name="name"
          value={(formState.prevValues.get('name') as string) || ''}
        />
      </fieldset>

      <div className="flex flex-row gap-4 justify-end items-center mt-2">
        <Link href="/auth" className="text-blue-500 underline cursor-pointer">
          Login
        </Link>
        <button
          type="submit"
          disabled={isPending}
          className="flex justify-center items-center rounded-sm bg-blue-500 w-48 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isPending ? <Loader /> : 'Sign up'}
        </button>
      </div>
    </>
  );
}
