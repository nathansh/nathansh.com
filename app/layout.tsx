import { Analytics } from '@vercel/analytics/next';
import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google';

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
  'Senior agentic product engineer in Berlin: product frontends and design systems in TypeScript, React, and Vue, connecting deep engineering experience with the multiplier of modern agentic engineering.';

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Nathan Shubert-Harbison',
  jobTitle: 'Senior Agentic Product Engineer',
  url: 'https://nathansh.com',
  description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Berlin',
    addressCountry: 'DE',
  },
  sameAs: [
    'https://github.com/nathansh',
    'https://www.linkedin.com/in/nathanshubertharbison/',
  ],
  knowsAbout: [
    'Frontend engineering',
    'Frontend architecture',
    'Design systems',
    'TypeScript',
    'React',
    'Vue',
    'Next.js',
    'Agentic engineering',
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL('https://nathansh.com'),
  title: {
    default: 'nathansh | Senior agentic product engineer',
    template: '%s | nathansh',
  },
  description,
  applicationName: 'nathansh.com',
  authors: [{ name: 'Nathan Shubert-Harbison', url: 'https://nathansh.com' }],
  creator: 'Nathan Shubert-Harbison',
  keywords: [
    'senior agentic product engineer',
    'senior frontend engineer',
    'agentic engineering',
    'design systems',
    'TypeScript',
    'React',
    'Vue',
    'Berlin',
  ],
  // Every section path renders the whole page, so they all point back to the root
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: 'nathansh.com',
    locale: 'en_GB',
    title: 'Nathan Shubert-Harbison | Senior agentic product engineer',
    description,
    // Static JPEG, no query string. LinkedIn drops the generated
    // /opengraph-image?hash PNG (alpha channel, hashed URL).
    images: [
      {
        url: '/og.jpg',
        width: 1200,
        height: 630,
        alt: 'Nathan Shubert-Harbison, senior agentic product engineer',
        type: 'image/jpeg',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nathan Shubert-Harbison | Senior agentic product engineer',
    description,
    images: ['/og.jpg'],
  },
};

export const viewport: Viewport = {
  themeColor: '#040404',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${plexMono.variable} ${plexSans.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
