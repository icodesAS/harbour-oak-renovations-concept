import type { Metadata, Viewport } from 'next'
import { Schibsted_Grotesk, Source_Serif_4 } from 'next/font/google'
import { MobileActionBar } from '@/components/site/mobile-action-bar'
import { SiteFooter } from '@/components/site/site-footer'
import { SiteHeader } from '@/components/site/site-header'
import './globals.css'

const display = Schibsted_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})

const body = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600'],
  style: ['normal', 'italic'],
  variable: '--font-body',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Harbour & Oak Renovations | Sunshine Coast builders',
  description:
    'Family-run renovation builders on the Sunshine Coast since 2012. Kitchens, bathrooms, extensions and whole homes with fixed-price quotes and a progress update every Friday.',
  robots: { index: false, follow: false },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
}

export const viewport: Viewport = {
  themeColor: '#1A1816',
  colorScheme: 'dark light',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-AU" suppressHydrationWarning className={`${display.variable} ${body.variable} bg-bg-dark`}>
      <body suppressHydrationWarning>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  )
}
