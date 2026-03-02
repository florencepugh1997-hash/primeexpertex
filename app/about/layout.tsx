import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About PrimeExpertex - Our Story & Mission',
  description: 'Learn about PrimeExpertex: a leading delivery company committed to fast, reliable, and sustainable shipping solutions since 2010.',
  keywords: 'about us, company history, delivery company, sustainable shipping',
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
