import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services - PrimeExpertex Delivery',
  description: 'Explore PrimeExpertex delivery services: standard delivery, express shipping, international delivery, and enterprise logistics solutions.',
  keywords: 'delivery services, express shipping, international delivery, logistics solutions',
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
