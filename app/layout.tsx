import './globals.css';
import type { Metadata } from 'next';
import { Toaster } from '@/components/ui/sonner';
import Script from 'next/script';

export const metadata: Metadata = {
  title: 'Bonk Mobile – Official Bonk.fun App',
  description: 'Early access to the Bonk Mobile app. Join the waitlist and trade memes on the go.',
  openGraph: {
    title: 'Bonk Mobile – Official Bonk.fun App',
    description: 'Early access to the Bonk Mobile app. Join the waitlist.',
    url: 'https://bonkmobile.com',
    siteName: 'Bonk Mobile',
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Bonk Mobile – Official Bonk.fun App',
    description: 'Early access to the Bonk Mobile app. Join the waitlist.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/paF3eCqL_400x400.png" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-black text-white overflow-x-hidden">
        {children}
        <Toaster 
          theme="dark" 
          position="top-center"
          toastOptions={{
            style: {
              background: 'rgba(0, 0, 0, 0.9)',
              border: '1px solid rgba(251, 146, 60, 0.3)',
              color: 'white',
            },
          }}
        />
        <Script 
          src="https://platform.twitter.com/widgets.js" 
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}