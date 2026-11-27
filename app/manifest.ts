import { MetadataRoute } from 'next'
import { connectDB } from '@/lib/db/connect'
import StoreData from '@/lib/db/models/store-data'

export const dynamic = 'force-dynamic'

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  let customFaviconUrl: string | null = null

  try {
    if (process.env.MONGODB_URI) {
      await connectDB()
      const faviconDoc = await StoreData.findOne({ key: 'favicon' }).lean()
      if (faviconDoc?.data && typeof faviconDoc.data === 'string' && faviconDoc.data.trim()) {
        customFaviconUrl = faviconDoc.data.trim()
      } else {
        const brandDoc = await StoreData.findOne({ key: 'brand_settings' }).lean()
        if (
          brandDoc?.data?.favicon &&
          typeof brandDoc.data.favicon === 'string' &&
          brandDoc.data.favicon.trim()
        ) {
          customFaviconUrl = brandDoc.data.favicon.trim()
        }
      }
    }
  } catch {
    // fallback to static icons
  }

  return {
    name: 'Castle of Princess',
    short_name: 'Castle of Princess',
    description: 'Discover premium Korean skincare and cosmetics at Castle of Princess.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07070a',
    theme_color: '#d4af37',
    icons: customFaviconUrl
      ? [
          {
            src: customFaviconUrl,
            sizes: '192x192 512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ]
      : [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'maskable',
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any',
          },
        ],
  }
}
