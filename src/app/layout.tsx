import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import AOSInitializer from "@/components/AOSInitializer";
import { generatePageMetadata } from "@/lib/metadata";
import QueryProvider from "@/lib/providers/QueryProvider";

export const metadata: Metadata = generatePageMetadata('home', 'en');

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
        <link rel="stylesheet" href="/assets/css/styles.css" />
        <link rel="modulepreload" href="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">
        <QueryProvider>
          <div className="page-wrapper">
            {children}
          </div>
          <AOSInitializer />
        </QueryProvider>

        {/* Scripts */}
        <Script src="https://code.jquery.com/jquery-3.7.1.min.js" strategy="beforeInteractive" />
        <Script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" strategy="beforeInteractive" />
        <Script src="https://unpkg.com/aos@next/dist/aos.js" strategy="beforeInteractive" />
        <Script type="module" src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
