import type { Metadata } from 'next'
import {
  Playfair_Display,
  Inter,
  Cormorant_Garamond,
  Cinzel,
  Lora,
  Bodoni_Moda,
  Plus_Jakarta_Sans,
} from 'next/font/google'
import './globals.css'
import { Toaster } from 'react-hot-toast'
import Providers from '@/components/layout/providers'

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
})

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
  display: 'swap',
})

const bodoni = Bodoni_Moda({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-bodoni',
  display: 'swap',
})

const lora = Lora({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-lora',
  display: 'swap',
})

function getSafeSiteUrl(): URL {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL
  if (envUrl && envUrl.startsWith('http')) {
    try {
      return new URL(envUrl)
    } catch (_) {
      // ignore
    }
  }
  return new URL('https://castleofprincess.com')
}

export async function generateMetadata(): Promise<Metadata> {
  const safeSiteUrl = getSafeSiteUrl()

  return {
    title: {
      default: 'Castle of Princess | Premium Korean Skincare in Bangladesh',
      template: '%s | Castle of Princess',
    },
    description:
      'Discover premium Korean skincare and cosmetics at Castle of Princess. Shop authentic K-beauty products including COSRX, Beauty of Joseon, Anua, Some By Mi, and more. Free delivery across Bangladesh.',
    keywords: [
      'Korean skincare Bangladesh',
      'skincare products BD',
      'cosmetics Bangladesh',
      'Korean beauty products',
      'K-beauty online store',
      'COSRX Bangladesh',
      'Beauty of Joseon Bangladesh',
    ],
    authors: [{ name: 'Castle of Princess' }],
    creator: 'Castle of Princess',
    metadataBase: safeSiteUrl,
    icons: {
      icon: [
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/icon.png', sizes: '64x64', type: 'image/png' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      shortcut: [{ url: '/favicon.ico', type: 'image/x-icon' }],
      apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
    },
    manifest: '/manifest.json',
    openGraph: {
      type: 'website',
      locale: 'en_US',
      url: safeSiteUrl.toString(),
      siteName: 'Castle of Princess',
      title: 'Castle of Princess | Premium Korean Skincare in Bangladesh',
      description:
        'Discover premium Korean skincare and cosmetics. Shop authentic K-beauty products with free delivery across Bangladesh.',
      images: [
        {
          url: '/categories/Cleanser.jpg',
          width: 1200,
          height: 630,
          alt: 'Castle of Princess',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Castle of Princess | Premium Korean Skincare',
      description: 'Premium Korean skincare and cosmetics in Bangladesh',
      images: ['/categories/Cleanser.jpg'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    verification: {
      google: 'googleb8ae0f6f145bbb98',
    },
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${inter.variable} ${cormorant.variable} ${cinzel.variable} ${bodoni.variable} ${lora.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preload" as="image" href="/hero-1.webp" type="image/webp" fetchPriority="high" />
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="font-jakarta selection:bg-gold/30 selection:text-white" suppressHydrationWarning>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: 'rgba(11, 10, 14, 0.94)',
                color: '#fbf8f3',
                border: '1px solid rgba(212, 175, 55, 0.28)',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 16px 40px rgba(0, 0, 0, 0.55), 0 0 18px rgba(212, 175, 55, 0.14)',
                borderRadius: '14px',
                fontSize: '13px',
              },
              success: {
                iconTheme: {
                  primary: '#d4af37',
                  secondary: '#0b0a0e',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  )
}

