'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import authClient from '@/app/_lib/auth-client';
import {
  Button,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  Modal,
  TextField,
  Spinner,
  toast,
} from '@heroui/react';
import {
  AccountSettingsForm,
  changePasswordFormSchema,
  ChangePasswordFormSchema,
} from '../_lib/definitions';

interface IChangePasswordFormProps {
  isOpen: boolean;
}

export default function ChangePasswordForm(props: IChangePasswordFormProps) {
  const t = useTranslations('AccountSettingsPage');
  const authT = useTranslations('betterAuth');
  const router = useRouter();
  const form = useForm<ChangePasswordFormSchema>({
    resolver: zodResolver(changePasswordFormSchema),
    mode: 'onTouched',
    defaultValues: {
      current_password: '',
      new_password: '',
      confirm_password: '',
    },
  });

  useEffect(() => {
    if (props.isOpen) {
      form.reset({
        current_password: '',
        new_password: '',
        confirm_password: '',
      });
    }
  }, [form, props.isOpen]);

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) {
      router.push(`/account-settings/${AccountSettingsForm.changePassword}`);
    } else {
      router.push('/account-settings');
    }
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    await authClient.changePassword({
      currentPassword: data.current_password,
      newPassword: data.new_password,
      fetchOptions: {
        onSuccess: () => {
          toast(t('passwordChangeConfirmed'), { variant: 'success' });
          router.push(`/account-settings`);
        },
        onError: (errorCtx) => {
          const castError = errorCtx.error as { code?: string };

          toast(castError.code ? authT(castError.code) : t('errorGeneric'), { variant: 'danger' });
        },
      },
    });
  });

  return (
    <Modal isOpen={props.isOpen} onOpenChange={handleOpenChange}>
      <Button type="button" variant="primary">
        {t('changePassword')}
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog>
            <Modal.CloseTrigger />
            <Form className="contents" onSubmit={handleSubmit}>
              <Modal.Header>
                <Modal.Heading>{t('changePasswordFormTitle')}</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <Fieldset>
                  <Fieldset.Group>
                    <Controller
                      control={form.control}
                      name="current_password"
                      render={({ field, fieldState, formState }) => (
                        <TextField
                          isRequired
                          isInvalid={!!fieldState.error}
                          isDisabled={formState.isSubmitting}
                          aria-label={t('currentPassword')}
                        >
                          <Label htmlFor="current-password" aria-labelledby="current-password">
                            {t('currentPassword')}
                          </Label>
                          <Input
                            id="current-password"
                            ref={field.ref}
                            type="password"
                            disabled={field.disabled}
                            name={field.name}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            value={field.value}
                          />
                          <FieldError>
                            {fieldState.error?.message ? t(fieldState.error.message) : ''}
                          </FieldError>
                        </TextField>
                      )}
                    />

                    <Controller
                      control={form.control}
                      name="new_password"
                      render={({ field, fieldState, formState }) => (
                        <TextField
                          isRequired
                          isInvalid={!!fieldState.error}
                          isDisabled={formState.isSubmitting}
                          aria-label={t('newPassword')}
                        >
                          <Label htmlFor="new-password" aria-labelledby="new-password">
                            {t('newPassword')}
                          </Label>
                          <Input
                            id="new-password"
                            ref={field.ref}
                            type="password"
                            disabled={field.disabled}
                            name={field.name}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            value={field.value}
                          />
                          <FieldError>
                            {fieldState.error?.message ? t(fieldState.error.message) : ''}
                          </FieldError>
                        </TextField>
                      )}
                    />

                    <Controller
                      control={form.control}
                      name="confirm_password"
                      render={({ field, fieldState, formState }) => (
                        <TextField
                          isRequired
                          isInvalid={!!fieldState.error}
                          isDisabled={formState.isSubmitting}
                          aria-label={t('confirmPassword')}
                        >
                          <Label htmlFor="confirm-password" aria-labelledby="confirm-password">
                            {t('confirmPassword')}
                          </Label>
                          <Input
                            id="confirm-password"
                            ref={field.ref}
                            type="password"
                            disabled={field.disabled}
                            name={field.name}
                            onChange={field.onChange}
                            onBlur={field.onBlur}
                            value={field.value}
                          />
                          <FieldError>
                            {fieldState.error?.message ? t(fieldState.error.message) : ''}
                          </FieldError>
                        </TextField>
                      )}
                    />
                  </Fieldset.Group>
                </Fieldset>
              </Modal.Body>
              <Modal.Footer>
                <Button type="button" variant="secondary" slot="close">
                  {t('close')}
                </Button>
                <Button
                  type="submit"
                  variant="primary"
                  isDisabled={!form.formState.isValid || form.formState.isSubmitting}
                >
                  {form.formState.isSubmitting ? (
                    <Spinner className="text-background" size="sm" />
                  ) : (
                    t('changePassword')
                  )}
                </Button>
              </Modal.Footer>
            </Form>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
