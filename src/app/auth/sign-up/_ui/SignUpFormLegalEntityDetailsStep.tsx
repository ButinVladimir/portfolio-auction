'use client';

import { useForm } from 'react-hook-form';
import { Button, FieldError, Fieldset, Form, Input, Label, TextField } from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import {
  signUpLegalEntityDetailsFormSchema,
  SignUpLegalEntityDetailsFormSchema,
} from '@/app/_lib/definitions';

interface SignUpFormLegalEntityDetailsStepProps {
  defaultValues: SignUpLegalEntityDetailsFormSchema;
  onSubmit: (data: SignUpLegalEntityDetailsFormSchema) => void;
  onGoBack: (data: SignUpLegalEntityDetailsFormSchema) => void;
}

export default function SignUpFormLegalEntityDetailsStep(
  props: SignUpFormLegalEntityDetailsStepProps
) {
  const { defaultValues, onSubmit, onGoBack } = props;
  const t = useTranslations('legalEntityDetails');

  const form = useForm<SignUpLegalEntityDetailsFormSchema>({
    resolver: zodResolver(signUpLegalEntityDetailsFormSchema),
    mode: 'onTouched',
    defaultValues,
  });

  const errors = form.formState.errors;

  const handleGoBack = () => {
    onGoBack(form.getValues());
  };

  return (
    <Form className="contents" onSubmit={form.handleSubmit(onSubmit)}>
      <Fieldset>
        <Fieldset.Legend>{t('title')}</Fieldset.Legend>

        <Fieldset.Group>
          <TextField
            isRequired
            isInvalid={!!errors.name}
            isDisabled={form.formState.isLoading}
            aria-label={t('name')}
          >
            <Label htmlFor="name" aria-labelledby="name">
              {t('name')}
            </Label>
            <Input id="name" {...form.register('name')} />
            <FieldError>{errors.name?.message ? t(errors.name.message) : ''}</FieldError>
          </TextField>

          <TextField
            isRequired
            isInvalid={!!errors.identification_number}
            isDisabled={form.formState.isLoading}
            aria-label={t('identificationNumber')}
          >
            <Label htmlFor="identification-number" aria-labelledby="identification-number">
              {t('identificationNumber')}
            </Label>
            <Input id="identification-number" {...form.register('identification_number')} />
            <FieldError>
              {errors.identification_number?.message ? t(errors.identification_number.message) : ''}
            </FieldError>
          </TextField>

          <TextField
            isRequired
            isInvalid={!!errors.address}
            isDisabled={form.formState.isLoading}
            aria-label={t('address')}
          >
            <Label htmlFor="address" aria-labelledby="address">
              {t('address')}
            </Label>
            <Input id="address" {...form.register('address')} />
            <FieldError>{errors.address?.message ? t(errors.address.message) : ''}</FieldError>
          </TextField>

          <TextField
            isRequired
            isInvalid={!!errors.contact_email}
            isDisabled={form.formState.isLoading}
            aria-label={t('contactEmail')}
          >
            <Label htmlFor="contact-email" aria-labelledby="contact-email">
              {t('contactEmail')}
            </Label>
            <Input id="contact-email" type="email" {...form.register('contact_email')} />
            <FieldError>
              {errors.contact_email?.message ? t(errors.contact_email.message) : ''}
            </FieldError>
          </TextField>

          <TextField
            isRequired
            isInvalid={!!errors.contact_phone}
            isDisabled={form.formState.isLoading}
            aria-label={t('contactPhone')}
          >
            <Label htmlFor="contact-phone" aria-labelledby="contact-phone">
              {t('contactPhone')}
            </Label>
            <Input id="contact-phone" type="tel" {...form.register('contact_phone')} />
            <FieldError>
              {errors.contact_phone?.message ? t(errors.contact_phone.message) : ''}
            </FieldError>
          </TextField>
        </Fieldset.Group>

        <Fieldset.Actions>
          <Button type="button" variant="outline" onClick={handleGoBack}>
            {t('back')}
          </Button>

          <Button type="submit" variant="primary" isDisabled={!form.formState.isValid}>
            {t('next')}
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
  );
}
