import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LeadProof OS | Conversion Audit Demo by Eric Jokl',
  description:
    'A portfolio-grade local service website audit tool by Eric Jokl, built to demonstrate conversion strategy, UI/UX, frontend engineering, and lead generation systems.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
