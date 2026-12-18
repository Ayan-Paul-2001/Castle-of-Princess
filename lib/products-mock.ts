import { adminProducts, type AdminProduct } from './admin-data'
import { getOptimizedImageUrl } from '@/lib/utils/cloudinary-url'

export interface MockProduct {
  id: string
  productId: string
  name: string
  slug: string
  image: string
  size?: string
  images: string[]
  price: number
  salePrice?: number
  rating: number
  reviewCount: number
  featured: boolean
  trending: boolean
  onSale: boolean
  stock: number
  category: string
  brand: string
  skinTypes: string[]
  skinConcerns: string[]
  soldCount: number
  createdAt: string
  description: string
  shortDescription: string
  ingredients: string
  howToUse?: string
  tags: string[]
  visibilityFlags?: string[]
}

export function normalizeCategorySlug(categoryName: string): string {
  const norm = (categoryName || '').trim().toLowerCase()
  if (norm === 'cleanser' || norm.includes('cleanser')) return 'cleanser'
  if (norm === 'toner-mist' || norm.includes('toner') || norm.includes('mist')) return 'toner-mist'
  if (norm === 'serum-essence' || norm.includes('serum') || norm.includes('essence')) return 'serum-essence'
  if (norm === 'moisturiser' || norm.includes('moisturiser') || norm.includes('moisturizer')) return 'moisturiser'
  if (norm === 'sun-protection' || norm.includes('sun') || norm.includes('spf')) return 'sun-protection'
  if (norm === 'face-mask' || norm.includes('face mask') || norm === 'mask') return 'face-mask'
  if (norm === 'exfoliator' || norm.includes('exfoliat')) return 'exfoliator'
  if (norm === 'eye-care' || norm.includes('eye')) return 'eye-care'
  if (norm === 'lip-care' || norm.includes('lip')) return 'lip-care'
  if (norm === 'makeup-remover' || norm.includes('makeup remover') || norm.includes('cleansing oil')) return 'makeup-remover'
  if (norm === 'skin-care-set-kits' || norm.includes('set') || norm.includes('kit')) return 'skin-care-set-kits'
  if (norm === 'hair-care' || norm.includes('hair')) return 'hair-care'
  return norm.replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'cleanser'
}

export function toTitleCase(value: string): string {
  return value
    .trim()
    .split(/\s+/)
    .map((word) => (word ? word.charAt(0).toUpperCase() + word.slice(1).toLowerCase() : ''))
    .join(' ')
}

function adminProductToMock(prod: AdminProduct): MockProduct {
  const urls = (prod.images || [])
    .slice()
    .sort((a, b) => Number(Boolean(b.isPrimary)) - Number(Boolean(a.isPrimary)))
    .map((img) => getOptimizedImageUrl(img.url))
    .filter(Boolean)

  const primary = urls[0] || '/categories/Cleanser.jpg'

  return {
    id: prod.id,
    productId: prod.id,
    name: prod.name,
    slug: prod.slug,
    image: primary,
    size: prod.variants?.length === 1 && prod.variants[0].name === 'Size' ? prod.variants[0].value : undefined,
    images: urls.length > 0 ? urls : [primary],
    price: prod.price,
    salePrice: prod.salePrice || undefined,
    rating: prod.rating ?? 0,
    reviewCount: prod.reviewCount || 0,
    featured: prod.featured,
    trending: prod.trending,
    onSale: prod.onSale,
    stock: prod.stock,
    category: normalizeCategorySlug(prod.category),
    brand: prod.brand,
    skinTypes: (prod.skinTypes || []).map(toTitleCase),
    skinConcerns: (prod.skinConcerns || []).map(toTitleCase),
    soldCount: prod.soldCount || 0,
    createdAt: prod.createdAt || '2026-11-01',
    description: prod.description,
    shortDescription: prod.shortDescription,
    ingredients: prod.ingredients || '',
    howToUse: prod.howToUse || '',
    tags: prod.tags || [],
    visibilityFlags: prod.visibilityFlags || prod.tags || [],
  }
}

export const mockProducts: MockProduct[] = adminProducts.map(adminProductToMock)
