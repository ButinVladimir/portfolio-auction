import { Suspense } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { ButtonGroup, Button, Drawer, Surface } from '@heroui/react';
import { Bars3Icon } from '@heroicons/react/24/solid';
import LocaleButton from '@/app/_ui/LocaleButton';
import ThemeButton from '@/app/_ui/ThemeButton';
import SidebarContent from './_ui/SidebarContent';
import SignedInLayoutSkeleton from './_ui/SignedInLayoutSkeleton';

export default async function LayoutWrapper({ children }: LayoutProps<'/'>) {
  return (
    <Suspense fallback={<SignedInLayoutSkeleton />}>
      <NextIntlClientProvider>
        <Surface variant="secondary" className="w-dvw min-h-dvh">
          <div className="h-10 w-full absolute z-10 bg-linear-to-b from-blue-500 to-blue-600 via-blue-500 shadow-sm shadow-accent-soft flex items-stretch justify-center">
            <div className="w-full sm:w-sm md:w-md lg:w-lg xl:w-xl h-full flex justify-between items-center">
              <Drawer>
                <Button size="sm" className="bg-transparent hover:text-foreground" isIconOnly>
                  <Bars3Icon />
                </Button>
                <Drawer.Backdrop>
                  <Drawer.Content placement="left">
                    <Drawer.Dialog>
                      <Drawer.CloseTrigger />
                      <SidebarContent />
                    </Drawer.Dialog>
                  </Drawer.Content>
                </Drawer.Backdrop>
              </Drawer>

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
