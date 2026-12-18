import demoSeedData from './demo-seed-data.json'

export type AdminMetric = {
  title: string
  value: number
  change: number
  format?: 'number' | 'currency' | 'percentage'
}

export type AdminProduct = {
  id: string
  name: string
  slug: string
  description: string
  shortDescription: string
  brand: string
  category: string
  price: number
  salePrice?: number
  stock: number
  images: Array<{
    id: string
    url: string
    alt: string
    isPrimary: boolean
  }>
  skinTypes: string[]
  skinConcerns: string[]
  tags: string[]
  ingredients?: string
  howToUse?: string
  variants: Array<{
    id: string
    name: string
    value: string
    stock: number
    priceModifier: number
  }>
  rating: number
  reviewCount: number
  status: 'active' | 'draft'
  featured: boolean
  trending: boolean
  onSale: boolean
  visibilityFlags?: string[]
  seo: {
    title: string
    description: string
    keywords: string[]
  }
  sku: string
  soldCount?: number
  createdAt?: string
}

export type AdminCategory = {
  id: string
  name: string
  slug: string
  productCount: number
  featured: boolean
  image?: string
}

export type AdminOrderStatus =
  | 'pending'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'

export type AdminOrder = {
  id: string
  customer: string
  email: string
  amount: number
  status: AdminOrderStatus
  paymentStatus: 'paid' | 'pending' | 'failed' | 'refunded'
  date: string
  items: number
  city: string
  transactionId?: string
  walletPhone?: string
  paymentMethod?: string
  shippingAddress?: {
    name: string
    phone: string
    address: string
    city: string
    postalCode: string
  }
}

export type AdminCustomer = {
  id: string
  name: string
  email: string
  contactNumber: string
  orders: number
  spent: number
  city: string
  status: 'active' | 'vip' | 'inactive'
  lastOrder: string
}

export type AdminCoupon = {
  id: string
  code: string
  discount: number
  type: 'percent' | 'fixed'
  minimumSpend: number
  expiresAt: string
  active: boolean
  description?: string
}

export type AdminBanner = {
  id: string
  title: string
  placement: 'home-hero' | 'category-strip' | 'flash-sale'
  cta: string
  active: boolean
}

export type AdminSubscriber = {
  id: string
  email: string
  source: string
  subscribedAt: string
  status: 'subscribed' | 'unsubscribed'
}

export type AdminReview = {
  id: string
  demo?: boolean
  product: string
  customer: string
  rating: number
  title: string
  status?: 'pending' | 'approved' | 'rejected'
  reply?: string
  replyBy?: string
  comment?: string
}

export const adminBrands: string[] = demoSeedData.brands as string[]
export const adminProducts: AdminProduct[] = demoSeedData.products as AdminProduct[]
export const adminCategories: AdminCategory[] = demoSeedData.categories as AdminCategory[]
export const adminOrders: AdminOrder[] = demoSeedData.orders as AdminOrder[]
export const adminCustomers: AdminCustomer[] = demoSeedData.customers as AdminCustomer[]
export const adminCoupons: AdminCoupon[] = demoSeedData.coupons as AdminCoupon[]
export const adminBanners: AdminBanner[] = demoSeedData.banners as AdminBanner[]
export const adminSubscribers: AdminSubscriber[] = demoSeedData.subscribers as AdminSubscriber[]
export const adminReviews: AdminReview[] = demoSeedData.reviews as AdminReview[]

const paidRevenue = adminOrders
  .filter((order) => order.paymentStatus === 'paid')
  .reduce((sum, order) => sum + order.amount, 0)

export const adminMetrics: AdminMetric[] = [
  { title: 'Total Revenue', value: paidRevenue, change: 24.6, format: 'currency' },
  { title: 'Total Orders', value: adminOrders.length, change: 14.2 },
  { title: 'Total Customers', value: adminCustomers.length, change: 18.5 },
  { title: 'Conversion Rate', value: 5.2, change: 1.6, format: 'percentage' },
]

export const topProducts = [...adminProducts]
  .sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0))
  .slice(0, 6)
  .map((product) => ({
    name: product.name,
    sales: product.soldCount || 0,
  }))

export const lowStockProducts = adminProducts
  .filter((product) => product.stock <= 10)
  .sort((a, b) => a.stock - b.stock)
  .map((product) => ({
    name: product.name,
    stock: product.stock,
  }))
