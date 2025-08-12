import type { Metadata } from "next";
import "./globals.css";
import AOSInitializer from "@/components/AOSInitializer";

export const metadata: Metadata = {
  title: "Specialized by STC",
  description: "Specialized by STC provides cutting-edge communication solutions designed specifically for defense and military applications.",
  keywords: "STC, communication, defense, military, specialized solutions",
  authors: [{ name: "STC" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Specialized by STC",
    description: "Specialized by STC provides cutting-edge communication solutions",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="icon" href="/assets/img/favicon.png" type="image/x-icon" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link rel="stylesheet" href="https://unpkg.com/aos@next/dist/aos.css" />
        <link rel="stylesheet" href="/assets/css/styles.css" />
        <script type="module" src="https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js"></script>
      </head>
      <body className="antialiased">
        <div className="page-wrapper">
          {children}
        </div>
        <AOSInitializer />

        {/* Scripts */}
        <script src="https://code.jquery.com/jquery-3.7.1.min.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
        <script src="https://unpkg.com/aos@next/dist/aos.js"></script>
      </body>
    </html>
  );
}
