'use client';

import { useForm } from 'react-hook-form';
import { Button, FieldError, Fieldset, Form, Input, Label, TextField } from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import {
  SignUpIndividualDetailsFormSchema,
  signUpIndividualDetailsFormSchema,
} from '@/app/_lib/definitions';

interface SignUpFormIndividualDetailsStepProps {
  defaultValues: SignUpIndividualDetailsFormSchema;
  onSubmit: (data: SignUpIndividualDetailsFormSchema) => void;
  onGoBack: (data: SignUpIndividualDetailsFormSchema) => void;
}

export default function SignUpFormIndividualDetailsStep(
  props: SignUpFormIndividualDetailsStepProps
) {
  const { defaultValues, onSubmit, onGoBack } = props;
  const t = useTranslations('individualDetails');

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
    <Form className="contents" onSubmit={form.handleSubmit(onSubmit)}>
      <Fieldset>
        <Fieldset.Legend>{t('title')}</Fieldset.Legend>

        <Fieldset.Group>
          <TextField
            isRequired
            isInvalid={!!errors.first_name}
            isDisabled={form.formState.isLoading}
            aria-label={t('firstName')}
          >
            <Label htmlFor="first-name" aria-labelledby="first-name">
              {t('firstName')}
            </Label>
            <Input id="first-name" {...form.register('first_name')} />
            <FieldError>
              {errors.first_name?.message ? t(errors.first_name.message) : ''}
            </FieldError>
          </TextField>

          <TextField
            isRequired
            isInvalid={!!errors.last_name}
            isDisabled={form.formState.isLoading}
            aria-label={t('lastName')}
          >
            <Label htmlFor="last-name" aria-labelledby="last-name">
              {t('lastName')}
            </Label>
            <Input id="last-name" {...form.register('last_name')} />
            <FieldError>{errors.last_name?.message ? t(errors.last_name.message) : ''}</FieldError>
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
