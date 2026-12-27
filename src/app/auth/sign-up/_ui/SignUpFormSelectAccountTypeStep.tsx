'use client';

import { Controller, useForm } from 'react-hook-form';
import { useTranslations } from 'next-intl';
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
  RadioGroup,
  Radio,
  Description,
} from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { UserType } from '@/backend/definitions';
import { useRouter } from 'next/navigation';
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

  const t = useTranslations('SignUpPage');
  const form = useForm<SignUpSelectAccountTypeFormSchema>({
    resolver: zodResolver(signUpSelectAccountTypeFormSchema),
    mode: 'onTouched',
    defaultValues,
  });
  const router = useRouter();

  const errors = form.formState.errors;

  const handleSignIn = () => {
    router.push('/auth/sign-in');
  };

  return (
    <Form className="contents" onSubmit={form.handleSubmit(onSubmit)}>
      <Fieldset>
        <Fieldset.Legend>{t('selectAnAccountType')}</Fieldset.Legend>

        <Fieldset.Group>
          <Controller
            control={form.control}
            name="account_type"
            render={({ field }) => (
              <RadioGroup
                ref={field.ref}
                name={field.name}
                value={field.value}
                onChange={field.onChange}
                onBlur={field.onBlur}
              >
                <Radio value={UserType.individual}>
                  <Radio.Content>
                    <Radio.Control>
                      <Radio.Indicator />
                    </Radio.Control>
                    {t('individual')}
                  </Radio.Content>
                </Radio>

                <Radio value={UserType.legalEntity}>
                  <Radio.Content>
                    <Radio.Control>
                      <Radio.Indicator />
                    </Radio.Control>
                    {t('legalEntity')}
                  </Radio.Content>
                </Radio>
              </RadioGroup>
            )}
          />
        </Fieldset.Group>

        <Fieldset.Actions>
          <Button type="button" variant="outline" onClick={handleSignIn}>
            {t('signIn')}
          </Button>

          <Button
            type="submit"
            variant="primary"
            isDisabled={!form.formState.isValid || form.formState.isSubmitting}
          >
            {t('next')}
          </Button>
        </Fieldset.Actions>
        <p className="text-xs text-red-600">{errors.account_type?.message}</p>
      </Fieldset>
    </Form>
  );
}
