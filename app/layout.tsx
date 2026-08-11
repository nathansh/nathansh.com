import type { Metadata } from 'next';
import { Source_Code_Pro } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import './style/app.scss';
import Viewport from '@/components/UI/Viewport';
const sourceCodePro = Source_Code_Pro({
  variable: '--font-source-code-pro',
  subsets: ['latin'],
  weight: ['400', '600'],
});

export const metadata: Metadata = {
  title: 'nathan.sh',
  description:
    'I create scalable design systems and clean, user-friendly interfaces to help teams build cohesive, high-quality products for humans.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sourceCodePro.className}`}>
        <Viewport>{children}</Viewport>
        <Analytics />
      </body>
    </html>
  );
}
