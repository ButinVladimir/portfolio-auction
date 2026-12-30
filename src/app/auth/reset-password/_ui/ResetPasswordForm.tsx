'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Form,
  Fieldset,
  Label,
  Input,
  FieldError,
  Button,
  TextField,
  Spinner,
  toast,
} from '@heroui/react';
import { useRouter } from 'next/navigation';
import { useLayoutEffect } from 'react';
import { useTranslations } from 'next-intl';
import authClient from '@/app/_lib/auth-client';
import { ResetPasswordFormSchema, changePasswordFormSchema } from '../_lib/definitions';

interface IResetPasswordFormProps {
  token: string;
}

export default function ResetPasswordForm(props: IResetPasswordFormProps) {
  const t = useTranslations('ResetPasswordPage');
  const authT = useTranslations('betterAuth');
  const { push } = useRouter();
  const { token } = props;

  const form = useForm<ResetPasswordFormSchema>({
    resolver: zodResolver(changePasswordFormSchema),
    mode: 'onTouched',
    defaultValues: {
      password: '',
      confirm_password: '',
    },
  });

  useLayoutEffect(() => {
    return () => {
      form.reset();
    };
  }, [form]);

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

    if (signInResult?.error?.code) {
      toast(authT(signInResult?.error?.code), { variant: 'danger' });
    }
  });

  return (
    <Form className="contents" onSubmit={handleSubmit}>
      <Fieldset>
        <Fieldset.Legend>{t('title')}</Fieldset.Legend>
        <Fieldset.Group>
          <TextField
            isRequired
            isInvalid={!!errors.password}
            isDisabled={form.formState.isSubmitting}
            aria-label={t('password')}
          >
            <Label htmlFor="password" aria-labelledby="password">
              {t('password')}
            </Label>
            <Input id="password" type="password" {...form.register('password')} />
            <FieldError>{errors.password?.message ? t(errors.password.message) : ''}</FieldError>
          </TextField>

          <TextField
            isRequired
            isInvalid={!!errors.confirm_password}
            isDisabled={form.formState.isSubmitting}
            aria-label={t('confirmPassword')}
          >
            <Label htmlFor="confirm-password" aria-labelledby="confirm-password">
              {t('confirmPassword')}
            </Label>
            <Input id="confirm-password" type="password" {...form.register('confirm_password')} />
            <FieldError>
              {errors.confirm_password?.message ? t(errors.confirm_password.message) : ''}
            </FieldError>
          </TextField>
        </Fieldset.Group>

        <Fieldset.Actions>
          <Button
            type="submit"
            variant="primary"
            isDisabled={!form.formState.isValid || form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? (
              <Spinner className="text-background" size="sm" />
            ) : (
              t('resetPassword')
            )}
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
  );
}
