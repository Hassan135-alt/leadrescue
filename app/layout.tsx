import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LeadRescue AI — Recover more of the leads you already have',
  description: 'Organize enquiries and follow up thoughtfully, all in one place.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
