'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  signUpAccountDetailsFormSchema,
  SignUpAccountDetailsFormSchema,
  SignUpFormResponse,
} from '../_lib/definitions';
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
import { useTranslations } from 'next-intl';

interface SignUpFormAccountDetailsStepProps {
  defaultValues: SignUpAccountDetailsFormSchema;
  onSubmit: (data: SignUpAccountDetailsFormSchema) => Promise<SignUpFormResponse>;
  onGoBack: (data: SignUpAccountDetailsFormSchema) => void;
}

export default function SignUpFormAccountDetailsStep(props: SignUpFormAccountDetailsStepProps) {
  const { defaultValues, onSubmit, onGoBack } = props;
  const t = useTranslations('SignUpPage');
  const authT = useTranslations('betterAuth');

  const form = useForm<SignUpAccountDetailsFormSchema>({
    resolver: zodResolver(signUpAccountDetailsFormSchema),
    mode: 'onTouched',
    defaultValues,
  });

  const errors = form.formState.errors;

  const handleGoBack = () => {
    onGoBack(form.getValues());
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    const result = await onSubmit(data);

    if (result?.code) {
      toast(authT(result?.code), { variant: 'danger' });
    }

    if (result.errors) {
      for (const [field, messages] of Object.entries(result.errors)) {
        if (!messages || messages.length === 0) {
          continue;
        }

        form.setError(field as keyof SignUpAccountDetailsFormSchema, {
          type: 'value',
          message: messages[0],
        });
      }
    }
  });

  return (
    <Form className="contents" onSubmit={handleSubmit}>
      <Fieldset>
        <Fieldset.Legend>{t('accountDetails')}</Fieldset.Legend>

        <Fieldset.Group>
          <TextField
            isRequired
            isInvalid={!!errors.user_email}
            isDisabled={form.formState.isSubmitting}
            aria-label={t('accountEmail')}
          >
            <Label htmlFor="user-email" aria-labelledby="user-email">
              {t('accountEmail')}
            </Label>
            <Input id="user-email" type="email" {...form.register('user_email')} />
            <FieldError>
              {errors.user_email?.message ? t(errors.user_email.message) : ''}
            </FieldError>
          </TextField>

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
          <Button type="button" variant="outline" onClick={handleGoBack}>
            {t('back')}
          </Button>

          <Button
            type="submit"
            variant="primary"
            isDisabled={!form.formState.isValid || form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? (
              <Spinner className="text-background" size="sm" />
            ) : (
              t('signUp')
            )}
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
  );
}
