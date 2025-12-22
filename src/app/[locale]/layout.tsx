import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LocaleCSSLoader from '@/components/LocaleCSSLoader';
import ThemeProvider from '@/components/ThemeProvider';
import PreviewTokenInitializer from '@/components/PreviewTokenInitializer';
import { getDirection } from '@/lib/utils';

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{
    locale: string;
  }>;
}

export default function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = React.use(params);
  const direction = getDirection(locale);
  const isEnglish = locale === 'en';

  return (
    <div dir={direction} lang={locale} className={isEnglish ? 'en-locale' : 'ar-locale'}>
      <LocaleCSSLoader locale={locale} />
      <PreviewTokenInitializer />
      <ThemeProvider>
        <Header locale={locale} />
        <main className="main">
          {children}
        </main>
        <Footer locale={locale} />
      </ThemeProvider>
    </div>
  );
} 