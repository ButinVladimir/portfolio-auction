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
  Spinner,
  toast,
} from '@heroui/react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import {
  RequestPasswordResetFormSchema,
  requestPasswordResetFormSchema,
} from '../_lib/definitions';
import { requestPasswordChange } from '../_actions/request-password-reset';

export default function RequestPasswordResetForm() {
  const t = useTranslations('RequestPasswordResetPage');
  const authT = useTranslations('betterAuth');
  const form = useForm<RequestPasswordResetFormSchema>({
    resolver: zodResolver(requestPasswordResetFormSchema),
    mode: 'onTouched',
    defaultValues: {
      email: '',
    },
  });
  const router = useRouter();

  useLayoutEffect(() => {
    return () => {
      form.reset();
    };
  }, [form]);

  const errors = form.formState.errors;

  const handleSignIn = () => {
    router.push('/auth/sign-in');
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    const result = await requestPasswordChange(data);

    if (result?.code) {
      toast(authT(result?.code), { variant: 'danger' });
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
    <Form className="contents" onSubmit={handleSubmit}>
      <Fieldset>
        <Fieldset.Legend>{t('title')}</Fieldset.Legend>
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
            <Input
              id="email-input"
              type="email"
              disabled={form.formState.isSubmitting}
              {...form.register('email')}
            />
            <FieldError>{errors.email?.message ? t(errors.email.message) : ''}</FieldError>
          </TextField>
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
            {form.formState.isSubmitting ? (
              <Spinner className="text-background" size="sm" />
            ) : (
              t('requestPasswordReset')
            )}
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
  );
}
