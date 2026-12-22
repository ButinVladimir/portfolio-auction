'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  signUpIndividualDetailsFormSchema,
  SignUpIndividualDetailsFormSchema,
} from '../_lib/definitions';

interface SignUpFormIndividualDetailsStepProps {
  defaultValues: SignUpIndividualDetailsFormSchema;
  onSubmit: (data: SignUpIndividualDetailsFormSchema) => void;
  onGoBack: (data: SignUpIndividualDetailsFormSchema) => void;
}

export default function SignUpFormIndividualDetailsStep(
  props: SignUpFormIndividualDetailsStepProps
) {
  const { defaultValues, onSubmit, onGoBack } = props;

  const form = useForm<SignUpIndividualDetailsFormSchema>({
    resolver: zodResolver(signUpIndividualDetailsFormSchema),
    mode: 'onTouched',
    defaultValues,
  });

  const errors = form.formState.errors;

  const handleGoBack = () => {
    onGoBack(form.getValues());
  };

  return (
    <form className="contents" onSubmit={form.handleSubmit(onSubmit)} noValidate>
      <h4 className="text-xl text-gray-950 mb-2">Individual details</h4>
      <fieldset className="flex flex-col gap-1">
        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="first-name">
            First name
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            id="first-name"
            {...form.register('first_name')}
          />
          <p className="text-xs text-red-600">{errors.first_name?.message}</p>
        </div>

        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="last-name">
            Last name
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            id="last-name"
            {...form.register('last_name')}
          />
          <p className="text-xs text-red-600">{errors.last_name?.message}</p>
        </div>

        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="last-name">
            Identification number
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            id="identification-number"
            {...form.register('identification_number')}
          />
          <p className="text-xs text-red-600">{errors.identification_number?.message}</p>
        </div>

        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="last-name">
            Address
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            id="address"
            {...form.register('address')}
          />
          <p className="text-xs text-red-600">{errors.address?.message}</p>
        </div>

        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="last-name">
            Contact email
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            id="contact_email"
            type="email"
            {...form.register('contact_email')}
          />
          <p className="text-xs text-red-600">{errors.contact_email?.message}</p>
        </div>

        <div className="flex flex-col gap-0.5">
          <label className="text-sm text-gray-700" htmlFor="last-name">
            Contact phone
          </label>
          <input
            className="block w-full rounded-md border bg-white border-gray-500 py-2 px-4 text-md outline-1 outline-gray-100 placeholder:text-gray-500"
            id="contact_phone"
            type="tel"
            {...form.register('contact_phone')}
          />
          <p className="text-xs text-red-600">{errors.contact_phone?.message}</p>
        </div>
      </fieldset>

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
          disabled={!form.formState.isValid}
          className="flex justify-center items-center rounded-sm bg-blue-500 text-white py-2 px-4 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-md"
        >
          Next
        </button>
      </div>
    </form>
  );
}
