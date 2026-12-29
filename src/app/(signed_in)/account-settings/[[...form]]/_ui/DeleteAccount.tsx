'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button, Modal, Spinner, toast, Typography } from '@heroui/react';
import { AccountSettingsForm } from '../_lib/definitions';
import { useState } from 'react';
import deleteAccount from '../_actions/delete-account';

interface IDeleteAccountDialogProps {
  isOpen: boolean;
}

export default function DeleteAccountDialog(props: IDeleteAccountDialogProps) {
  const t = useTranslations('AccountSettingsPage');
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);

  const handleOpenChange = (isOpen: boolean) => {
    if (isOpen) {
      router.push(`/account-settings/${AccountSettingsForm.deleteAccount}`);
    } else {
      router.push(`/account-settings`);
    }
  };

  const handleSubmit = async () => {
    setIsPending(true);

    try {
      const result = await deleteAccount();

      if (result.message) {
        throw new Error();
      }
    } catch (error) {
      console.error(error);
      toast(t('errorGeneric'), { variant: 'danger' });
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Modal isOpen={props.isOpen} onOpenChange={handleOpenChange}>
      <Button type="button" variant="danger">
        {t('deleteAccount')}
      </Button>

      <Modal.Backdrop>
        <Modal.Container>
          <Modal.Dialog>
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>{t('deleteAccountTitle')}</Modal.Heading>
            </Modal.Header>
            <Modal.Body>
              <Typography type="body">{t('deleteAccountWarning')}</Typography>
            </Modal.Body>
            <Modal.Footer>
              <Button type="button" variant="secondary" slot="close">
                {t('close')}
              </Button>
              <Button type="button" variant="danger" isDisabled={isPending} onClick={handleSubmit}>
                {isPending ? <Spinner className="text-background" size="sm" /> : t('deleteAccount')}
              </Button>
            </Modal.Footer>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
}
