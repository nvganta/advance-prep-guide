import type { Metadata } from 'next';
import { Source_Serif_4, DM_Sans } from 'next/font/google';
import { AppProvider } from '@/lib/context';
import './globals.css';

const sourceSerif = Source_Serif_4({
  variable: '--font-source-serif',
  subsets: ['latin'],
  display: 'swap',
});

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Advance | AI for Educators Prep Guide',
  description:
    'Prepare for the AI for Educators programme. Clear explanations, Indian classroom examples, and interactive exercises to help teachers build AI literacy before the training begins.',
  keywords: ['AI', 'educators', 'teachers', 'India', 'SOAR', 'AI literacy', 'training'],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSerif.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
