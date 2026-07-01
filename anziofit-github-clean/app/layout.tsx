import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import { ToastProvider } from '@/components/ui/toast'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-display',
  subsets: ['latin'],
  weight: ['700', '800'],
})
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL('https://anziofit.it'),
  title: 'Anzio Fitness Club — Una palestra tranquilla ad Anzio',
  description:
    'Una palestra ad Anzio dove non ti senti fuori posto. Vieni a fare un giro: la prima visita è gratuita e senza impegno.',
  generator: 'v0.app',
  openGraph: {
    title: 'Anzio Fitness Club — Una palestra tranquilla ad Anzio',
    description:
      'Una palestra ad Anzio dove non ti senti fuori posto. Prima visita gratuita e senza impegno.',
    type: 'website',
    locale: 'it_IT',
    images: [{ url: '/images/hero-gym.png', width: 1200, height: 630, alt: 'Anzio Fitness Club' }],
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#1a1a1a',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="it"
      className={`${geistSans.variable} ${geistMono.variable} ${plusJakarta.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        <ToastProvider />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
