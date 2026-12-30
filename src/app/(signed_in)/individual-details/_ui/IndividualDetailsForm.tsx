'use client';

import { Controller, useForm } from 'react-hook-form';
import {
  Button,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  Spinner,
  TextField,
  toast,
} from '@heroui/react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useLayoutEffect } from 'react';
import { IndividualDetailsFormSchema, individualDetailsFormSchema } from '@/app/_lib/definitions';
import { updateIndividualDetails } from '../_actions/update-individual-details';

interface IndividualDetailsFormProps {
  defaultValues: IndividualDetailsFormSchema;
}

export const dynamic = 'force-dynamic';

export default function IndividualDetailsForm(props: IndividualDetailsFormProps) {
  const { defaultValues } = props;
  const t = useTranslations('individualDetails');

  const form = useForm<IndividualDetailsFormSchema>({
    resolver: zodResolver(individualDetailsFormSchema),
    mode: 'onTouched',
    defaultValues,
  });

  useLayoutEffect(() => {
    return () => {
      form.reset();
    };
  }, [form]);

  const handleSubmit = form.handleSubmit(async (data) => {
    try {
      await updateIndividualDetails(data);
      toast(t('detailsUpdated'), { variant: 'success' });
    } catch (error) {
      console.error(error);
      toast(t('errorGeneric'), { variant: 'danger' });
    }
  });

  return (
    <Form className="contents" onSubmit={handleSubmit}>
      <Fieldset>
        <Fieldset.Legend>{t('title')}</Fieldset.Legend>

        <Fieldset.Group>
          <Controller
            control={form.control}
            name="first_name"
            render={({ field, fieldState, formState }) => (
              <TextField
                isRequired
                isInvalid={!!fieldState.error}
                isDisabled={formState.isSubmitting}
                aria-label={t('firstName')}
              >
                <Label htmlFor="first-name" aria-labelledby="first-name">
                  {t('firstName')}
                </Label>
                <Input
                  id="first-name"
                  ref={field.ref}
                  disabled={field.disabled}
                  name={field.name}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  value={field.value}
                />
                <FieldError>
                  {fieldState.error?.message ? t(fieldState.error?.message) : ''}
                </FieldError>
              </TextField>
            )}
          />

          <Controller
            control={form.control}
            name="last_name"
            render={({ field, fieldState, formState }) => (
              <TextField
                isRequired
                isInvalid={!!fieldState.error}
                isDisabled={formState.isSubmitting}
                aria-label={t('lastName')}
              >
                <Label htmlFor="last-name" aria-labelledby="last-name">
                  {t('lastName')}
                </Label>
                <Input
                  id="last-name"
                  ref={field.ref}
                  disabled={field.disabled}
                  name={field.name}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  value={field.value}
                />
                <FieldError>
                  {fieldState.error?.message ? t(fieldState.error?.message) : ''}
                </FieldError>
              </TextField>
            )}
          />

          <Controller
            control={form.control}
            name="identification_number"
            render={({ field, fieldState, formState }) => (
              <TextField
                isRequired
                isInvalid={!!fieldState.error}
                isDisabled={formState.isSubmitting}
                aria-label={t('identificationNumber')}
              >
                <Label htmlFor="identification-number" aria-labelledby="identification-number">
                  {t('identificationNumber')}
                </Label>
                <Input
                  id="identification-number"
                  ref={field.ref}
                  disabled={field.disabled}
                  name={field.name}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  value={field.value}
                />
                <FieldError>
                  {fieldState.error?.message ? t(fieldState.error?.message) : ''}
                </FieldError>
              </TextField>
            )}
          />

          <Controller
            control={form.control}
            name="address"
            render={({ field, fieldState, formState }) => (
              <TextField
                isRequired
                isInvalid={!!fieldState.error}
                isDisabled={formState.isSubmitting}
                aria-label={t('address')}
              >
                <Label htmlFor="address" aria-labelledby="address">
                  {t('address')}
                </Label>
                <Input
                  id="address"
                  ref={field.ref}
                  disabled={field.disabled}
                  name={field.name}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  value={field.value}
                />
                <FieldError>
                  {fieldState.error?.message ? t(fieldState.error?.message) : ''}
                </FieldError>
              </TextField>
            )}
          />

          <Controller
            control={form.control}
            name="contact_email"
            render={({ field, fieldState, formState }) => (
              <TextField
                isRequired
                isInvalid={!!fieldState.error}
                isDisabled={formState.isSubmitting}
                aria-label={t('contactEmail')}
              >
                <Label htmlFor="address" aria-labelledby="contact-email">
                  {t('contactEmail')}
                </Label>
                <Input
                  id="contact-email"
                  ref={field.ref}
                  disabled={field.disabled}
                  name={field.name}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  value={field.value}
                />
                <FieldError>
                  {fieldState.error?.message ? t(fieldState.error?.message) : ''}
                </FieldError>
              </TextField>
            )}
          />

          <Controller
            control={form.control}
            name="contact_phone"
            render={({ field, fieldState, formState }) => (
              <TextField
                isRequired
                isInvalid={!!fieldState.error}
                isDisabled={formState.isSubmitting}
                aria-label={t('contactPhone')}
              >
                <Label htmlFor="address" aria-labelledby="contact-phone">
                  {t('contactPhone')}
                </Label>
                <Input
                  id="contact-phone"
                  ref={field.ref}
                  disabled={field.disabled}
                  name={field.name}
                  onChange={field.onChange}
                  onBlur={field.onBlur}
                  value={field.value}
                />
                <FieldError>
                  {fieldState.error?.message ? t(fieldState.error?.message) : ''}
                </FieldError>
              </TextField>
            )}
          />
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
              t('updateDetails')
            )}
          </Button>
        </Fieldset.Actions>
      </Fieldset>
    </Form>
  );
}
