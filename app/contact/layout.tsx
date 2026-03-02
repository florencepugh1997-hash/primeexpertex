import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact PrimeExpertex - Get in Touch',
  description: 'Contact PrimeExpertex for questions, support, or inquiries. Reach our team via phone, email, or contact form. 24/7 customer support available.',
  keywords: 'contact us, customer support, shipping inquiry',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
