import type { Metadata } from 'next'
import './globals.css'
import { Navigation } from '@/components/Navigation'
import { Footer } from '@/components/Footer'

export const metadata: Metadata = {
  title: 'AI Utility Hub — Intelligence as a Utility',
  description:
    'Pay-per-use AI intelligence. Access scalable AI capabilities from simple tasks to complex problem-solving with metered intelligence tokens. No subscriptions, no upfront costs.',
  keywords: [
    'AI utility',
    'metered intelligence',
    'pay-per-use AI',
    'intelligence tokens',
    'scalable AI',
    'AI as a service',
    'affordable AI',
    'AI accessibility',
  ],
  openGraph: {
    title: 'AI Utility Hub — Intelligence as a Utility',
    description:
      'Pay only for the AI intelligence you use. Scalable, affordable, and accessible to everyone.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
