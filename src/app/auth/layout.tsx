import { Suspense } from 'react';
import { ButtonGroup, Surface } from '@heroui/react';
import LocaleButton from '@/app/_ui/LocaleButton';
import ThemeButton from '@/app/_ui/ThemeButton';
import { NextIntlClientProvider } from 'next-intl';
import AuthLayoutSkeleton from './_ui/AuthLayoutSkeleton';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <Suspense fallback={<AuthLayoutSkeleton />}>
      <NextIntlClientProvider>
        <Surface variant="secondary" className="w-dvw min-h-dvh">
          <div className="h-10 w-full absolute z-10 bg-linear-to-b from-blue-500 to-blue-600 via-blue-500 shadow-sm shadow-accent-soft flex items-stretch justify-center">
            <div className="w-full sm:w-sm md:w-md lg:w-lg xl:w-xl h-full flex justify-end items-center">
              <ButtonGroup variant="primary">
                <ThemeButton />
                <LocaleButton />
              </ButtonGroup>
            </div>
          </div>
          <div className="w-full min-h-dvh flex items-stretch justify-center">
            <Surface
              variant="default"
              className="w-full sm:w-sm md:w-md lg:w-lg xl:w-xl box-border bg-background px-8 pt-20 pb-12 shadow-xl shadow-accent-soft"
            >
              {children}
            </Surface>
          </div>
        </Surface>
      </NextIntlClientProvider>
    </Suspense>
  );
}
