import { type Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { redirect } from 'next/navigation';
import { AccountSettingsForm } from './_lib/definitions';
import ChangeEmailForm from './_ui/ChangeEmailForm';
import ChangePasswordForm from './_ui/ChangePasswordForm';
import DeleteAccountDialog from './_ui/DeleteAccount';
import getUser from '@/app/_lib/get-user';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('AccountSettingsPage');

  return {
    title: t('title'),
    description: t('pageDescription'),
  };
}

interface AccountSettingsPageProps extends PageProps<'/account-settings/[[...form]]'> {
  params: Promise<{
    form?: AccountSettingsForm[];
  }>;
}

export default async function AccountSettingsPage(props: AccountSettingsPageProps) {
  const params = await props.params;
  const user = await getUser();

  if (!user) {
    redirect('/auth/sign-in');
  }

  return (
    <div className="w-full flex flex-col lg:flex-row flex-wrap gap-2 justify-between">
      <ChangeEmailForm
        defaultEmail={user.email}
        isOpen={params?.form?.[0] === AccountSettingsForm.changeEmail}
      />

      <ChangePasswordForm isOpen={params?.form?.[0] === AccountSettingsForm.changePassword} />

      <DeleteAccountDialog isOpen={params?.form?.[0] === AccountSettingsForm.deleteAccount} />
    </div>
  );
}
