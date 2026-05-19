import type { Metadata } from 'next'
import { Poppins, DM_Serif_Display } from 'next/font/google'
import './globals.css'
import { CartProvider } from '@/lib/context/CartContext'
import Header from '@/components/Header'
import Footer from '@/components/Footer'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

const dmSerif = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://whoopstraps.com'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Whoopstraps — Correas Custom para WHOOP',
    template: '%s | Whoopstraps',
  },
  description: 'Correas premium para WHOOP diseñadas para quienes no se conforman con lo ordinario.',
  keywords: ['WHOOP strap', 'correa WHOOP', 'WHOOP band custom', 'accesorios fitness'],
  openGraph: {
    type: 'website', locale: 'es_ES', url: siteUrl, siteName: 'Whoopstraps',
    title: 'Whoopstraps — Correas Custom para WHOOP',
    description: 'Correas premium para WHOOP diseñadas para quienes no se conforman con lo ordinario.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Whoopstraps — Correas Custom para WHOOP',
    description: 'Correas premium para WHOOP diseñadas para quienes no se conforman con lo ordinario.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${poppins.variable} ${dmSerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[var(--bg)] text-[var(--fg)] font-sans">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  )
}
