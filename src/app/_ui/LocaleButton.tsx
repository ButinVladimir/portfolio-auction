'use client';

import { Button } from '@heroui/react';
import { useLocale } from 'next-intl';
import { useState } from 'react';
import switchLocale from '@/app/_actions/switch-locale';

export default function LocaleButton() {
  const locale = useLocale();
  const [isPending, setIsPending] = useState(false);

  const handleSwitchLocale = async () => {
    setIsPending(true);

    try {
      await switchLocale(locale);
    } catch (error) {
      console.error(error);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Button
      size="sm"
      className="bg-transparent hover:text-foreground"
      isPending={isPending}
      onClick={handleSwitchLocale}
    >
      {locale === 'en' ? 'EN' : 'RU'}
    </Button>
  );
}
