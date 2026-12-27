'use server';

import { cookies } from 'next/headers';

async function switchLocale(locale: string) {
  const nextLocale = locale === 'en' ? 'ru' : 'en';

  const store = await cookies();
  store.set('locale', nextLocale);
}

export default switchLocale;
