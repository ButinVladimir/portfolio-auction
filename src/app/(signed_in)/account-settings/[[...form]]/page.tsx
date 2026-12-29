import { Auth, User } from 'better-auth';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { io } from 'next/cache';
import container from '@/backend/container';
import serviceIdentifiers from '@/backend/identifiers';
import { AccountSettingsForm } from './_lib/definitions';
import ChangeEmailForm from './_ui/ChangeEmailForm';
import ChangePasswordForm from './_ui/ChangePasswordForm';
import DeleteAccountDialog from './_ui/DeleteAccount';

interface AccountSettingsPageProps extends PageProps<'/account-settings/[[...form]]'> {
  params: Promise<{
    form?: AccountSettingsForm[];
  }>;
}

export default async function AccountSettingsPage(props: AccountSettingsPageProps) {
  const params = await props.params;

  const auth = await container.getAsync<Auth>(serviceIdentifiers.auth);
  await io();
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  const user = session?.user as User | undefined;

  if (!user) {
    notFound();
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
