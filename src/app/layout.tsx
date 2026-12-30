import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ThemeProvider } from 'next-themes';
import { Toast } from '@heroui/react';
import './globals.css';
import { getTranslations } from 'next-intl/server';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations('layout');

  return {
    title: {
      template: t('pageTitle'),
      default: '',
    },
    description: t('projectDescription'),
  };
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${geistSans.className} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Toast.Provider />
        <ThemeProvider themes={['light', 'dark']}>{children}</ThemeProvider>
      </body>
    </html>
  );
}
