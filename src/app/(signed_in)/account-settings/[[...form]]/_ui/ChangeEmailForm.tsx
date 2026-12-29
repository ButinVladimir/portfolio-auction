'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Button,
  FieldError,
  Fieldset,
  Form,
  Input,
  Label,
  Modal,
  Spinner,
  TextField,
  toast,
} from '@heroui/react';
import {
  AccountSettingsForm,
  changeEmailFormSchema,
  ChangeEmailFormSchema,
} from '../_lib/definitions';
import authClient from '@/app/_lib/auth-client';
import { useEffect } from 'react';

interface IChangeEmailFormProps {
  defaultEmail: string;
  isOpen: boolean;
}

export default function ChangeEmailForm(props: IChangeEmailFormProps) {
  const t = useTranslations('AccountSettingsPage');
  const router = useRouter();
  const form = useForm<ChangeEmailFormSchema>({
    resolver: zodResolver(changeEmailFormSchema),
    mode: 'onTouched',
    defaultValues: {
      new_email: props.defaultEmail,
    },
  });

  useEffect(() => {
    if (props.isOpen) {
      form.reset({ new_email: props.defaultEmail });
    }
  }, [form, props.defaultEmail, props.isOpen]);

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) {
      router.push(`/account-settings/${AccountSettingsForm.changeEmail}`);
    } else {
      router.push(`/account-settings`);
    }
  };

  const handleSubmit = form.handleSubmit(async (data) => {
    await authClient.changeEmail({
      newEmail: data.new_email,
      fetchOptions: {
        onSuccess: () => {
          toast(t('emailChangeConfirmed'), { variant: 'success' });
          router.push(`/account-settings`);
        },
        onError: (error) => {
          console.error(error);
          toast(t('errorGeneric'), { variant: 'danger' });
        },
      },
    });
  });

  return (
    <Modal isOpen={props.isOpen} onOpenChange={handleOpenChange}>
      <Button type="button" variant="primary">
        {t('changeEmail')}
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog>
            <Modal.CloseTrigger />
            <Form className="contents" onSubmit={handleSubmit}>
              <Modal.Header>
                <Modal.Heading>{t('changeEmailFormTitle')}</Modal.Heading>
              </Modal.Header>
              <Modal.Body>
                <Fieldset>
                  <Fieldset.Group>
                    <Controller
                      control={form.control}
                      name="new_email"
                      render={({ field, fieldState, formState }) => (
                        <TextField
                          isRequired
                          isInvalid={!!fieldState.error}
                          isDisabled={formState.isSubmitting}
                          aria-label={t('newEmail')}
                        >
                          <Label htmlFor="new-email" aria-labelledby="new-email">
                            {t('newEmail')}
                          </Label>
                          <Input
                            id="new-email"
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
                    t('changeEmail')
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
