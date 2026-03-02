import type { Metadata } from 'next'
import { Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const poppins = Poppins({
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins-custom',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'PrimeExpertex - Fast & Reliable Delivery Service',
  description: 'Ship faster with PrimeExpertex. Fast, reliable, and affordable delivery solutions with real-time tracking. Available nationwide and globally.',
  keywords: 'delivery, shipping, logistics, package tracking, express delivery, nationwide shipping',
  authors: [{ name: 'PrimeExpertex' }],
  creator: 'PrimeExpertex',
  publisher: 'PrimeExpertex',
  formatDetection: {
    email: false,
    telephone: false,
    address: false,
  },
  metadataBase: new URL('https://primeexpertex.com'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://primeexpertex.com',
    siteName: 'PrimeExpertex',
    title: 'PrimeExpertex - Fast & Reliable Delivery Service',
    description: 'Ship faster with PrimeExpertex. Fast, reliable, and affordable delivery solutions with real-time tracking.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'PrimeExpertex - Delivery Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PrimeExpertex - Fast & Reliable Delivery Service',
    description: 'Ship faster with PrimeExpertex. Real-time tracking and nationwide coverage.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable}`}>
      <body className="antialiased font-sans">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
