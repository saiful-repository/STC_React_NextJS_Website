import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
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
  const isArabic = locale === 'ar';

  return (
    <div dir={direction} lang={locale}>
      {/* Conditionally load locale-specific CSS */}
      {isEnglish && (
        <link rel="stylesheet" href="/assets/css/en.css" />
      )}
      {isArabic && (
        <link rel="stylesheet" href="/assets/css/ar.css" />
      )}
      
      <Header locale={locale} />
      <main className="main">
        {children}
      </main>
      <Footer locale={locale} />
    </div>
  );
} 