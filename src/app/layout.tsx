import type { Metadata } from 'next';
import './globals.css';
import { Newsreader, Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from '@/components/providers';

export const metadata: Metadata = {
  metadataBase: new URL('https://matiasgimenez.vercel.app'),
  title: {
    default: 'Matias Gimenez | Software Engineer',
    template: '%s | Matias Gimenez',
  },
  description:
    'Software Engineer at PwC AI Services. Building Python backend systems, FastAPI libraries, and developer tooling.',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    title: 'Matias Gimenez | Software Engineer',
    description:
      'Software Engineer at PwC AI Services. Building Python backend systems, FastAPI libraries, and developer tooling.',
    url: 'https://matiasgimenez.vercel.app',
    siteName: 'Matias Gimenez',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Matias Gimenez | Software Engineer',
    description:
      'Software Engineer at PwC AI Services. Building Python backend systems, FastAPI libraries, and developer tooling.',
  },
};

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

const newsreader = Newsreader({
  subsets: ['latin'],
  display: 'swap',
  style: ['normal', 'italic'],
  variable: '--font-serif',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className={`h-full ${plusJakartaSans.variable} ${newsreader.variable}`}
      suppressHydrationWarning
    >
      <body className='min-h-full font-sans antialiased selection:bg-primary/25 selection:text-foreground'>
        <ThemeProvider
          attribute='class'
          defaultTheme='dark'
          disableTransitionOnChange
        >
          <div className='mx-auto flex min-h-screen max-w-5xl flex-col px-5 sm:px-8'>
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
