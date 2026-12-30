'use client';

import { useLayoutEffect } from 'react';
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
  toast,
  Spinner,
} from '@heroui/react';
import authClient from '@/app/_lib/auth-client';
import { useTranslations } from 'next-intl';
import { useRouter } from 'next/navigation';
import { SignInFormSchema, signInFormSchema } from '../_lib/definitions';

export default function SignInForm() {
  const t = useTranslations('SignInPage');
  const authT = useTranslations('betterAuth');
  const form = useForm<SignInFormSchema>({
    resolver: zodResolver(signInFormSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const router = useRouter();

  useLayoutEffect(() => {
    return () => {
      form.reset();
    };
  }, [form]);

  const errors = form.formState.errors;

  const handleSubmit = form.handleSubmit(async (data) => {
    const signInResult = await authClient.signIn.email({
      email: data.email,
      password: data.password,
      callbackURL: '/welcome',
      rememberMe: true,
    });

    if (signInResult.error?.code) {
      toast(authT(signInResult.error.code), { variant: 'danger' });
    }
  });

  const handleSignUp = () => {
    router.push('/auth/sign-up');
  };

  const handleRequestPasswordReset = () => {
    router.push('/auth/request-password-reset');
  };

  return (
    <Form className="contents" onSubmit={handleSubmit}>
      <Fieldset>
        <Fieldset.Group>
          <TextField
            isRequired
            isInvalid={!!errors.email}
            isDisabled={form.formState.isSubmitting}
            aria-label={t('accountEmail')}
          >
            <Label htmlFor="email-input" aria-labelledby="email-input">
              {t('accountEmail')}
            </Label>
            <Input id="email-input" {...form.register('email')} />
            <FieldError>{errors.email?.message ? t(errors.email.message) : ''}</FieldError>
          </TextField>

          <TextField
            isRequired
            isInvalid={!!errors.password}
            isDisabled={form.formState.isSubmitting}
            aria-label={t('password')}
          >
            <Label htmlFor="password-input" aria-labelledby="password-input">
              {t('password')}
            </Label>
            <Input
              id="password-input"
              type="password"
              disabled={form.formState.isSubmitting}
              {...form.register('password')}
            />
            <FieldError>{errors.password?.message ? t(errors.password.message) : ''}</FieldError>
          </TextField>
        </Fieldset.Group>

        <Fieldset.Actions>
          <Button type="button" variant="outline" onClick={handleSignUp}>
            {t('signUp')}
          </Button>

          <Button type="button" variant="outline" onClick={handleRequestPasswordReset}>
            {t('resetPassword')}
          </Button>

          <Button
            type="submit"
            variant="primary"
            isDisabled={!form.formState.isValid || form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? (
              <Spinner className="text-background" size="sm" />
            ) : (
              t('signIn')
            )}
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
  );
}
