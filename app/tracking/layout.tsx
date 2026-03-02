import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Track Your Shipment - PrimeExpertex',
  description: 'Track your package in real-time with PrimeExpertex. Enter your tracking number to get instant updates on your delivery status.',
  keywords: 'track package, shipment tracking, real-time tracking, delivery tracking',
};

export default function TrackingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
