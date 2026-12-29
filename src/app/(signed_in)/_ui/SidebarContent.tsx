'use client';

import { Button, Drawer, Spinner, Link, Typography } from '@heroui/react';
import { BriefcaseIcon, UserCircleIcon, UserIcon } from '@heroicons/react/24/outline';
import { useRouter } from 'next/navigation';
import authClient from '@/app/_lib/auth-client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import NavLink from 'next/link';
import { User } from '@/backend/services/auth';
import { UserType } from '@/backend/definitions';

export default function SidebarContent() {
  const router = useRouter();
  const session = authClient.useSession();
  const t = useTranslations('layout');
  const [signOutPending, setSignOutPending] = useState(false);

  if (!session?.data?.user) {
    return <span className="text-md">There will be a skeleton</span>;
  }

  const user = session.data.user as unknown as User;

  const handleSignOut = async () => {
    setSignOutPending(true);

    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            router.push('/auth/sign-in');
          },
          onResponse: () => {
            setSignOutPending(false);
          },
        },
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <Drawer.Header>
        <Drawer.Heading>{session.data.user.email}</Drawer.Heading>
      </Drawer.Header>
      <Drawer.Body>
        <nav className="flex flex-col gap-4 items-stretch mt-6">
          <NavLink href="/account-settings">
            <Link>
              <Link.Icon className="ms-0.5 mr-1.5 size-6">
                <UserCircleIcon />
              </Link.Icon>
              <Typography type="body">{t('accountSettings')}</Typography>
            </Link>
          </NavLink>

          {user.user_type === UserType.individual && (
            <NavLink href="/individual-details">
              <Link>
                <Link.Icon className="ms-0.5 mr-1.5 size-6">
                  <UserIcon />
                </Link.Icon>
                <Typography type="body">{t('individualDetails')}</Typography>
              </Link>
            </NavLink>
          )}

          {user.user_type === UserType.legalEntity && (
            <NavLink href="/legal-entity-details">
              <Link>
                <Link.Icon className="ms-0.5 mr-1.5 size-6">
                  <BriefcaseIcon />
                </Link.Icon>
                <Typography type="body">{t('legalEntityDetails')}</Typography>
              </Link>
            </NavLink>
          )}
        </nav>
      </Drawer.Body>
      <Drawer.Footer>
        <Button type="button" isDisabled={signOutPending} onClick={handleSignOut}>
          {signOutPending ? <Spinner className="text-background" size="sm" /> : t('signOut')}
        </Button>
      </Drawer.Footer>
    </>
  );
}
