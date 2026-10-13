import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './style/app.scss';

const plexMono = IBM_Plex_Mono({
  variable: '--font-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

const plexSans = IBM_Plex_Sans({
  variable: '--font-plex-sans',
  subsets: ['latin'],
  weight: ['400', '500'],
});

const description =
  'Senior frontend engineer in Berlin. Product UI and design systems in TypeScript, React and Vue, working with coding agents.';

export const metadata: Metadata = {
  metadataBase: new URL('https://nathansh.com'),
  title: 'nathansh.com | Senior agentic product engineer',
  description,
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'nathansh.com',
    title: 'Nathan Shubert-Harbison | Senior agentic product engineer',
    description,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nathan Shubert-Harbison | Senior agentic product engineer',
    description,
  },
};

export const viewport: Viewport = {
  themeColor: '#040507',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plexMono.variable} ${plexSans.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
