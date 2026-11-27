'use client'

import { useEffect, useMemo, useState, FormEvent } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ChevronLeft, ChevronRight, Search, X, ShieldCheck, Sparkles, Truck, Award } from 'lucide-react'
import toast from 'react-hot-toast'
import { buttonVariants } from '@/components/ui/button'
import SectionReveal from '@/components/ui/section-reveal'
import ProductCard from '@/components/products/product-card'
import CmsRichText from '@/components/cms/cms-rich-text'
import { stripCmsHtml } from '@/lib/cms/rich-text'
import { useCmsPage } from '@/lib/cms/use-cms-page'
import { getMockProducts, getAdminCategories } from '@/lib/products-store'

const defaultHeroSlides = [
  {
    eyebrow: 'Luxury K-Beauty',
    title: 'Glossy Rituals For Radiant Skin',
    description:
      'Discover premium Korean skincare and cosmetics curated for modern beauty lovers in Bangladesh.',
    accent: 'Exclusive launches, bestsellers, and silky formulas in one destination.',
    image: '/hero-1.webp',
    primaryHref: '/products',
    primaryLabel: 'Shop The Collection',
    secondaryHref: '/products?featured=true',
    secondaryLabel: 'View Featured',
  },
  {
    eyebrow: 'Glass Skin Edit',
    title: 'Hydration That Looks Like Light',
    description:
      'Build a glow-first routine with essences, toners, and serums from iconic Korean skincare brands.',
    accent: 'Shop glossy textures and barrier-loving formulas for luminous skin.',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=75',
    primaryHref: '/products?concern=glass-skin',
    primaryLabel: 'Shop Glass Skin',
    secondaryHref: '/products?category=serum-essence',
    secondaryLabel: 'Explore Serums',
  },
  {
    eyebrow: 'Flash Beauty Drop',
    title: 'New Season. New Princess Energy.',
    description:
      'Elevate your beauty shelf with trending Korean skincare, makeup, and limited-time luxury offers.',
    accent: 'Designed for soft glam mornings, silky nights, and premium gifting.',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=75',
    primaryHref: '/products?onSale=true',
    primaryLabel: 'Shop Offers',
    secondaryHref: '/about',
    secondaryLabel: 'Our Story',
  },
]

const defaultHeroParticles = [
  { left: '8%', top: '18%', delay: '0.2s' },
  { left: '15%', top: '70%', delay: '1.1s' },
  { left: '22%', top: '38%', delay: '0.7s' },
  { left: '30%', top: '82%', delay: '1.8s' },
  { left: '37%', top: '16%', delay: '0.4s' },
  { left: '43%', top: '58%', delay: '1.4s' },
  { left: '51%', top: '26%', delay: '0.9s' },
  { left: '59%', top: '76%', delay: '1.6s' },
  { left: '66%', top: '35%', delay: '0.6s' },
  { left: '74%', top: '63%', delay: '1.3s' },
  { left: '82%', top: '22%', delay: '0.5s' },
  { left: '89%', top: '48%', delay: '1.9s' },
]

const defaultFeaturedCategories = [
  {
    name: 'Cleanser',
    slug: 'cleanser',
    image: '/categories/Cleanser.jpg',
    description: 'Low-pH daily cleansing essentials for soft, balanced skin.',
  },
  {
    name: 'Toner & Mist',
    slug: 'toner-mist',
    image: '/categories/toner-mist.jpg',
    description: 'Calming Heartleaf & Hanbang layers that prep your skin for glow.',
  },
  {
    name: 'Serum & Essence',
    slug: 'serum-essence',
    image: '/categories/serum-essence.jpg',
    description: 'Targeted Snail Mucin, Centella, Propolis & TXA treatments.',
  },
  {
    name: 'Moisturiser',
    slug: 'moisturiser',
    image: '/categories/Moisturiser.jpg',
    description: 'Silky ceramide & deep-sea mineral moisture to seal hydration.',
  },
  {
    name: 'Sun Protection',
    slug: 'sun-protection',
    image: '/categories/sun-protection.jpg',
    description: 'Zero-white-cast Korean SPF50+ with featherlight finishes.',
  },
  {
    name: 'Face Mask',
    slug: 'face-mask',
    image: '/categories/face-mask.jpg',
    description: 'Overnight sleeping masks and Jeju volcanic pore rituals.',
  },
]

const defaultBestSellingProducts = [
  {
    id: 'prod_2',
    productId: 'prod_2',
    brand: 'Beauty of Joseon',
    name: 'Beauty of Joseon Relief Sun: Rice + Probiotics SPF50+ PA++++',
    slug: 'beauty-of-joseon-relief-sun-rice-probiotics',
    image:
      'https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=900&h=900&q=80',
    price: 2250,
    salePrice: 1890,
    rating: 4.9,
    reviewCount: 318,
    featured: true,
    trending: true,
    onSale: true,
    stock: 35,
  },
  {
    id: 'prod_1',
    productId: 'prod_1',
    brand: 'COSRX',
    name: 'COSRX Advanced Snail 96 Mucin Power Essence',
    slug: 'cosrx-advanced-snail-96-mucin-power-essence',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=900&h=900&q=80',
    price: 3200,
    salePrice: 2650,
    rating: 4.9,
    reviewCount: 245,
    featured: true,
    trending: true,
    onSale: true,
    stock: 28,
  },
  {
    id: 'prod_3',
    productId: 'prod_3',
    brand: 'Anua',
    name: 'Anua Heartleaf 77% Soothing Toner',
    slug: 'anua-heartleaf-77-soothing-toner',
    image:
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=900&h=900&q=80',
    price: 2150,
    salePrice: 1790,
    rating: 4.8,
    reviewCount: 194,
    featured: true,
    trending: true,
    onSale: true,
    stock: 7,
  },
  {
    id: 'prod_6',
    productId: 'prod_6',
    brand: 'COSRX',
    name: 'COSRX Low pH Good Morning Gel Cleanser',
    slug: 'cosrx-low-ph-good-morning-cleanser',
    image:
      'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=900&h=900&q=80',
    price: 1750,
    salePrice: 1450,
    rating: 4.7,
    reviewCount: 310,
    featured: false,
    trending: true,
    onSale: true,
    stock: 42,
  },
]

const defaultFeaturedProducts = [
  {
    id: 'prod_8',
    productId: 'prod_8',
    brand: 'SKIN1004',
    name: 'SKIN1004 Madagascar Centella Ampoule',
    slug: 'skin1004-madagascar-centella-ampoule',
    image:
      'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=900&h=900&q=80',
    price: 2650,
    salePrice: 2290,
    rating: 4.9,
    reviewCount: 208,
    featured: true,
    trending: true,
    onSale: true,
    stock: 19,
  },
  {
    id: 'prod_9',
    productId: 'prod_9',
    brand: 'Anua',
    name: 'Anua Niacinamide 10% + TXA 4% Dark Spot Correcting Serum',
    slug: 'anua-niacinamide-10-txa-4-dark-spot-serum',
    image:
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=900&h=900&q=80',
    price: 2850,
    salePrice: 2490,
    rating: 4.9,
    reviewCount: 167,
    featured: true,
    trending: true,
    onSale: true,
    stock: 6,
  },
  {
    id: 'prod_14',
    productId: 'prod_14',
    brand: 'Torriden',
    name: 'Torriden DIVE-IN Low Molecular Hyaluronic Acid Serum',
    slug: 'torriden-dive-in-hyaluronic-acid-serum',
    image:
      'https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?auto=format&fit=crop&w=900&h=900&q=80',
    price: 2650,
    salePrice: 2350,
    rating: 4.9,
    reviewCount: 152,
    featured: true,
    trending: true,
    onSale: true,
    stock: 21,
  },
  {
    id: 'prod_20',
    productId: 'prod_20',
    brand: 'Castle of Princess',
    name: 'Castle of Princess Royal Glass Skin 4-Step K-Beauty Kit',
    slug: 'royal-glass-skin-4-step-k-beauty-kit',
    image: '/categories/skin-care-set-kits.jpg',
    price: 7900,
    salePrice: 6450,
    rating: 5.0,
    reviewCount: 89,
    featured: true,
    trending: true,
    onSale: true,
    stock: 4,
  },
]

const defaultAllProductsMini = [
  {
    name: 'Snail 96 Mucin Essence',
    slug: 'cosrx-advanced-snail-96-mucin-power-essence',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&h=400&q=80',
    price: '৳2,650',
  },
  {
    name: 'BOJ Relief Sun SPF50+',
    slug: 'beauty-of-joseon-relief-sun-rice-probiotics',
    image:
      'https://images.unsplash.com/photo-1619451334792-150fd785ee74?auto=format&fit=crop&w=400&h=400&q=80',
    price: '৳1,890',
  },
  {
    name: 'Anua Heartleaf 77% Toner',
    slug: 'anua-heartleaf-77-soothing-toner',
    image:
      'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=400&h=400&q=80',
    price: '৳1,790',
  },
  {
    name: 'Some By Mi Miracle Toner',
    slug: 'some-by-mi-aha-bha-pha-30-days-miracle-toner',
    image:
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=400&h=400&q=80',
    price: '৳2,290',
  },
  {
    name: 'SKIN1004 Centella Ampoule',
    slug: 'skin1004-madagascar-centella-ampoule',
    image:
      'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=400&h=400&q=80',
    price: '৳2,290',
  },
  {
    name: 'Laneige Berry Lip Mask',
    slug: 'laneige-lip-sleeping-mask-berry',
    image:
      'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=400&h=400&q=80',
    price: '৳1,990',
  },
  {
    name: 'Torriden DIVE-IN Serum',
    slug: 'torriden-dive-in-hyaluronic-acid-serum',
    image:
      'https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?auto=format&fit=crop&w=400&h=400&q=80',
    price: '৳2,350',
  },
  {
    name: 'Round Lab Dokdo Lotion',
    slug: 'round-lab-dokdo-tone-softening-lotion',
    image:
      'https://images.unsplash.com/photo-1617897903246-719242758050?auto=format&fit=crop&w=400&h=400&q=80',
    price: '৳2,450',
  },
]

const defaultGalleryImages = [
  {
    title: 'Glossy Shelf',
    subtitle: 'Luxury skincare display',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=900&h=1200&fit=crop&auto=format',
    span: 'md:row-span-2',
  },
  {
    title: 'Radiance Ritual',
    subtitle: 'Silky textures and soft glow',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=900&h=900&fit=crop&auto=format',
    span: '',
  },
  {
    title: 'K-Beauty Mood',
    subtitle: 'Modern feminine beauty',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=900&h=900&fit=crop&auto=format',
    span: '',
  },
  {
    title: 'Premium Care',
    subtitle: 'Hydration, calm, and glow',
    image:
      'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&h=1200&fit=crop&auto=format',
    span: '',
  },
  {
    title: 'Beauty Ritual',
    subtitle: 'Editorial-inspired luxury frame',
    image:
      'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=900&h=1200&fit=crop&auto=format',
    span: 'md:col-span-2',
  },
  {
    title: 'Silk Glow',
    subtitle: 'Soft gold ambience',
    image:
      'https://images.unsplash.com/photo-1526045478516-99145907023c?w=900&h=1200&fit=crop&auto=format',
    span: '',
  },
  {
    title: 'Night Ritual',
    subtitle: 'Cinematic skincare mood',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=900&h=900&fit=crop&auto=format',
    span: '',
  },
  {
    title: 'Gloss Finish',
    subtitle: 'Luminous textures',
    image:
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=900&h=900&fit=crop&auto=format',
    span: '',
  },
]

const defaultFeaturedBrands = [
  'COSRX',
  'Beauty of Joseon',
  'Anua',
  'Some By Mi',
  'Round Lab',
  'SKIN1004',
  'Laneige',
  'Innisfree',
  'Torriden',
]

const defaultCustomerReviews = [
  {
    name: 'Nusrat Jahan',
    location: 'Dhaka',
    rating: 5,
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&auto=format',
    title: 'The products feel genuinely premium',
    review:
      'My order arrived beautifully packed and every product felt authentic. The COSRX essence completely changed my skin texture within weeks.',
  },
  {
    name: 'Farzana Ahmed',
    location: 'Chattogram',
    rating: 5,
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&auto=format',
    title: 'Luxury shopping experience',
    review:
      'The website looks elegant and the skincare selection is amazing. I loved how easy it was to find products for sensitive skin.',
  },
  {
    name: 'Sadia Rahman',
    location: 'Sylhet',
    rating: 5,
    image:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&auto=format',
    title: 'Best K-beauty store I have tried',
    review:
      'I ordered toner, cleanser, and sunscreen. Everything was original, delivery was smooth, and my skin has never looked this fresh.',
  },
]

const defaultLandingBeautyShots = [
  {
    title: 'Glow Ritual',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&h=1200&fit=crop&auto=format',
  },
  {
    title: 'Editorial Shelf',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&h=1200&fit=crop&auto=format',
  },
  {
    title: 'Soft Luxury',
    image:
      'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900&h=1200&fit=crop&auto=format',
  },
]

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [subscribing, setSubscribing] = useState(false)
  const [brandSettings, setBrandSettings] = useState({
    homepageHeadline: '',
    metaDescription: '',
  })

  const { page } = useCmsPage('home')

  const getSectionData = (type: string) =>
    (page.sections.find((section) => section.type === type)?.data ?? {}) as any

  const heroData = getSectionData('home.hero')
  const heroSlides = useMemo(() => {
    const fallbackImages = [
      '/categories/Face%20Mask.jpg',
      '/categories/Serum%20%26%20Essence.jpg',
      '/categories/Sun%20Protection.jpg',
      ...defaultHeroSlides.map((slide) => slide.image),
    ].filter((image) => typeof image === 'string' && image.trim().length > 0)

    const rawSlides = Array.isArray(heroData.slides) ? heroData.slides : null
    const baseSlides = rawSlides && rawSlides.length > 0 ? rawSlides : defaultHeroSlides

    const normalized = (baseSlides ?? [])
      .filter(Boolean)
      .map((slide: any, index: number) => {
        const hasImage = typeof slide?.image === 'string' && slide.image.trim().length > 0
        const result = {
          ...slide,
          image: hasImage ? slide.image : fallbackImages[index % fallbackImages.length],
        }
        // Only fall back to brand settings if the CMS slide has no title/description configured
        if (index === 0) {
          if (!String(result.title ?? '').trim() && brandSettings.homepageHeadline) {
            result.title = brandSettings.homepageHeadline
          }
          if (!String(result.description ?? '').trim() && brandSettings.metaDescription) {
            result.description = brandSettings.metaDescription
          }
        }
        return result
      })
      .filter((slide: any) => typeof slide?.image === 'string' && slide.image.trim().length > 0)

    return normalized.length > 0 ? normalized : defaultHeroSlides
  }, [heroData.slides, brandSettings])
  const heroParticles = (heroData.particles ?? defaultHeroParticles) as any[]
  const heroAutoSlideMs = Number(heroData.autoSlideMs ?? 5000) || 5000

  const [categorySearchQuery, setCategorySearchQuery] = useState('')
  const [realCategories, setRealCategories] = useState<any[]>([])

  const categoriesData = getSectionData('home.categories')
  const rawFeaturedCategories = (categoriesData.items ?? defaultFeaturedCategories) as any[]

  const featuredCategories = useMemo(() => {
    if (realCategories.length === 0) {
      return rawFeaturedCategories
    }

    const featuredAdmin = realCategories.filter((rc) => rc.featured)
    const cmsMap = new Map<string, any>()
    rawFeaturedCategories.forEach((item) => {
      cmsMap.set(item.slug.toLowerCase().trim(), item)
    })

    return featuredAdmin.map((rc) => {
      const slugKey = rc.slug.toLowerCase().trim()
      const cmsCat = cmsMap.get(slugKey)

      return {
        name: rc.name,
        slug: rc.slug,
        image: rc.image || cmsCat?.image || 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=80',
        description: cmsCat?.description || `Explore our premium selection of ${rc.name.toLowerCase()} products.`,
      }
    })
  }, [rawFeaturedCategories, realCategories])

  const filteredCategories = useMemo(() => {
    if (!categorySearchQuery.trim()) return featuredCategories
    const query = categorySearchQuery.toLowerCase().trim()
    return featuredCategories.filter(
      (category) =>
        stripCmsHtml(category.name).toLowerCase().includes(query) ||
        stripCmsHtml(category.description).toLowerCase().includes(query)
    )
  }, [featuredCategories, categorySearchQuery])

  const bestSellingData = (page.sections.find(
    (section) => section.type === 'home.bestSelling' || section.type === 'home.bestsellers'
  )?.data ?? {}) as any
  const landingBeautyShots = (bestSellingData.beautyShots ?? defaultLandingBeautyShots) as any[]

  const [realProducts, setRealProducts] = useState<any[]>([])

  useEffect(() => {
    const loadLocalData = () => {
      setRealProducts(getMockProducts())
      setRealCategories(getAdminCategories())
      const savedBrand = localStorage.getItem('cop_brand_settings')
      if (savedBrand) {
        try {
          setBrandSettings(prev => ({ ...prev, ...JSON.parse(savedBrand) }))
        } catch (e) {
          console.error('Error parsing brand settings on homepage:', e)
        }
      }
    }

    loadLocalData()

    window.addEventListener('cop:syncComplete', loadLocalData)
    return () => {
      window.removeEventListener('cop:syncComplete', loadLocalData)
    }
  }, [])

  const bestSellingProducts = useMemo(() => {
    const raw = (bestSellingData.products ?? defaultBestSellingProducts) as any[]
    if (realProducts.length === 0) return raw
    return raw.map((p) => {
      const real = realProducts.find(
        (rp) => rp.slug === p.slug || rp.id === p.productId || rp.id === p.id
      )
      if (real) {
        return {
          ...p,
          brand: real.brand || p.brand,
          rating: real.rating,
          reviewCount: real.reviewCount,
        }
      }
      return p
    })
  }, [bestSellingData.products, realProducts])

  const featuredData = getSectionData('home.featuredProducts')
  const featuredProducts = useMemo(() => {
    const raw = (featuredData.products ?? defaultFeaturedProducts) as any[]
    if (realProducts.length === 0) return raw
    return raw.map((p) => {
      const real = realProducts.find(
        (rp) => rp.slug === p.slug || rp.id === p.productId || rp.id === p.id
      )
      if (real) {
        return {
          ...p,
          brand: real.brand || p.brand,
          rating: real.rating,
          reviewCount: real.reviewCount,
        }
      }
      return p
    })
  }, [featuredData.products, realProducts])

  const allProductsData = getSectionData('home.allProductsMini')
  const allProductsMini = (allProductsData.items ?? defaultAllProductsMini) as any[]

  const galleryData = getSectionData('home.gallery')
  const galleryImages = (galleryData.items ?? defaultGalleryImages) as any[]

  const brandsData = getSectionData('home.brands')
  const featuredBrands = (brandsData.brands ?? defaultFeaturedBrands) as any[]

  const concernsData = getSectionData('home.concerns')
  const concerns = (concernsData.items ??
    [
      { name: 'Acne', icon: '🔥' },
      { name: 'Dry Skin', icon: '💧' },
      { name: 'Oily Skin', icon: '⚡' },
      { name: 'Sensitive', icon: '🌸' },
      { name: 'Glass Skin', icon: '✨' },
      { name: 'Dark Spots', icon: '🌙' },
    ]) as any[]

  const reviewsData = getSectionData('home.reviews')
  const customerReviews = (reviewsData.items ?? defaultCustomerReviews) as any[]

  const newsletterData = getSectionData('home.newsletter')
  const newsletterImages = (newsletterData.images ?? landingBeautyShots.slice(0, 2)) as any[]

  const normalizedGalleryImages = useMemo(() => {
    const items = (galleryImages ?? []).filter(Boolean)
    return items.filter(
      (item) => typeof item?.image === 'string' && item.image.trim().length > 0
    )
  }, [galleryImages])

  useEffect(() => {
    setActiveSlide((current) => {
      if (heroSlides.length === 0) return 0
      return Math.min(current, heroSlides.length - 1)
    })
  }, [heroSlides.length])

  useEffect(() => {
    if (heroSlides.length < 2) return
    const interval = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % heroSlides.length)
    }, heroAutoSlideMs)

    return () => window.clearInterval(interval)
  }, [heroSlides.length, heroAutoSlideMs])

  const currentSlide = heroSlides[activeSlide] ?? heroSlides[0] ?? defaultHeroSlides[0]

  const goToPreviousSlide = () => {
    setActiveSlide((current) =>
      current === 0 ? heroSlides.length - 1 : current - 1
    )
  }

  const goToNextSlide = () => {
    setActiveSlide((current) => (current + 1) % heroSlides.length)
  }

  const handleNewsletterSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const trimmed = newsletterEmail.trim()
    if (!trimmed || !trimmed.includes('@')) {
      toast.error('Please enter a valid email address')
      return
    }
    setSubscribing(true)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: trimmed }),
      })
      if (res.ok) {
        toast.success('Welcome to the Castle of Princess club!')
      } else {
        toast.success('Subscribed to Castle of Princess updates!')
      }
      setNewsletterEmail('')
    } catch {
      toast.success('Subscribed to Castle of Princess updates!')
      setNewsletterEmail('')
    } finally {
      setSubscribing(false)
    }
  }

  const concernHints: Record<string, string> = {
    'acne care': 'Breakouts & marks',
    acne: 'Breakouts & marks',
    hydration: 'Plump + dewy',
    'dry skin': 'Plump + dewy',
    'oily skin': 'Balance & pores',
    sensitive: 'Calm redness',
    'glass skin': 'Luminous glow',
    'dark spots': 'Bright & even',
    brightening: 'Glow + clarity',
    antiaging: 'Firm + smooth',
    soothing: 'Calm redness',
    'pore care': 'Refine texture',
  }

  const orderedSections = useMemo(() => {
    if (!page.sections) return []
    return [...page.sections]
  }, [page.sections])

  return (
    <main className="min-h-screen overflow-x-clip">
      {orderedSections.map((section) => {
        if (!section.enabled) return null

        switch (section.type) {
          case 'home.hero':
            return (
              <div key={section.id}>
                <section className="relative min-h-[76svh] sm:min-h-[90svh] overflow-hidden">
                  {/* Cinematic Crossfade + Subtle Ken Burns Background */}
                  <AnimatePresence mode="sync" initial={false}>
                    <motion.div
                      key={`${currentSlide.image}-${activeSlide}`}
                      initial={{ opacity: 0, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.02 }}
                      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={currentSlide.image}
                        alt={stripCmsHtml(currentSlide.title) || 'Hero banner'}
                        fill
                        priority
                        fetchPriority="high"
                        sizes="100vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </AnimatePresence>

                  <div className="absolute inset-0 bg-[#07070a]/50" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#07070a]/95 via-[#07070a]/72 to-[#07070a]/25" />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#07070a]/30 via-transparent to-[#07070a]" />
                  <div className="absolute inset-0 silk-overlay" />

                  {/* Ambient Champagne Aura Glow */}
                  <motion.div
                    key={`hero-aura-${activeSlide}`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                    className="pointer-events-none absolute -left-24 top-1/4 h-72 w-72 sm:h-[420px] sm:w-[420px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.16),transparent_70%)] blur-2xl"
                  />

                  {/* Floating particles */}
                  <div className="absolute inset-0 hidden overflow-hidden sm:block">
                    {heroParticles.map((particle, i) => (
                      <div
                        key={i}
                        className="absolute w-1.5 h-1.5 bg-gold-light/25 rounded-full animate-pulse"
                        style={{
                          left: particle.left,
                          top: particle.top,
                          animationDelay: particle.delay,
                        }}
                      />
                    ))}
                  </div>

                  <div className="relative z-10 flex min-h-[76svh] sm:min-h-[90svh] items-center px-4 pt-10 pb-8 sm:pt-16 sm:pb-14 lg:pt-20">
                    <div className="mx-auto grid w-full max-w-7xl gap-6 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_290px] lg:items-end">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeSlide}
                          initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -12, filter: 'blur(3px)' }}
                          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
                          className="max-w-4xl text-center sm:text-left"
                        >
                          <motion.div
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.04, ease: [0.22, 1, 0.36, 1] }}
                            className="mb-3 sm:mb-5"
                          >
                            <span className="luxury-pill px-3.5 py-1 text-[10px] font-cinzel uppercase tracking-[0.26em] text-gold-light sm:px-5 sm:py-1.5 sm:text-[11px] sm:tracking-[0.32em]">
                              <Sparkles className="h-3 w-3 text-gold shrink-0" />
                              <CmsRichText content={currentSlide.eyebrow} as="span" />
                            </span>
                          </motion.div>

                          <h1 className="font-playfair text-3xl font-bold leading-[1.08] tracking-[-0.025em] text-pearl sm:text-5xl md:text-6xl xl:text-[4.6rem]">
                            Castle of Princess
                          </h1>

                          <motion.h2
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.09, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-2 sm:mt-3.5 max-w-3xl font-cormorant italic text-xl font-semibold leading-snug text-gradient-gold sm:text-4xl md:text-[3.1rem]"
                          >
                            <CmsRichText content={currentSlide.title} as="span" />
                          </motion.h2>

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                          >
                            <CmsRichText
                              content={currentSlide.description}
                              as="div"
                              className="mx-auto mt-2.5 max-w-xl text-xs font-light leading-relaxed text-pearl/80 sm:mx-0 sm:mt-5 sm:text-base md:text-lg"
                            />

                            <CmsRichText
                              content={currentSlide.accent}
                              as="div"
                              className="mx-auto mt-2 max-w-xl font-cinzel text-[9px] uppercase tracking-[0.22em] text-gold/85 sm:mx-0 sm:mt-3 sm:text-[11px] sm:tracking-[0.26em]"
                            />
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.48, delay: 0.19, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-5 flex flex-wrap items-center justify-center gap-2.5 sm:mt-8 sm:justify-start sm:gap-3.5"
                          >
                            <Link
                              href={currentSlide.primaryHref || '/products'}
                              className={buttonVariants({
                                variant: 'gold',
                                className: 'h-9 px-4 text-xs sm:h-11 sm:px-7 sm:text-sm md:h-12 md:px-8',
                              })}
                            >
                              {currentSlide.primaryLabel || 'Shop Collection'}
                              <ArrowRight className="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4 shrink-0" />
                            </Link>
                            <Link
                              href={currentSlide.secondaryHref || '/products?featured=true'}
                              className={buttonVariants({
                                variant: 'outline',
                                className: 'h-9 px-4 text-xs sm:h-11 sm:px-7 sm:text-sm md:h-12 md:px-8',
                              })}
                            >
                              {currentSlide.secondaryLabel || 'View Featured'}
                            </Link>
                          </motion.div>

                          {/* Subtle Editorial Metrics */}
                          <div className="mt-5 sm:mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 border-t border-white/10 pt-4 text-[10px] sm:text-xs text-pearl/70">
                            <span className="tabular-price"><strong className="font-playfair text-sm sm:text-base text-gold-light">9+</strong> Iconic Seoul Brands</span>
                            <span className="text-gold/40">✦</span>
                            <span className="tabular-price"><strong className="font-playfair text-sm sm:text-base text-gold-light">4.9★</strong> Verified Love</span>
                            <span className="hidden sm:inline text-gold/40">✦</span>
                            <span className="hidden sm:inline"><strong className="font-playfair text-sm sm:text-base text-gold-light">100%</strong> Authentic Seal</span>
                          </div>
                        </motion.div>
                      </AnimatePresence>

                      <div className="flex flex-col items-center gap-3 sm:gap-5 lg:items-end">
                        <div className="luxury-card hidden w-full max-w-[290px] rounded-[1.75rem] p-4 lg:block">
                          <div className="flex items-center justify-between">
                            <p className="font-cinzel text-[10px] uppercase tracking-[0.3em] text-gold/90">
                              Editorial Editions
                            </p>
                            <span className="tabular-price font-cinzel text-[10px] text-gold/70">
                              0{activeSlide + 1} / 0{heroSlides.length}
                            </span>
                          </div>
                          <div className="mt-3 space-y-2.5">
                            {heroSlides.map((slide: any, index: number) => {
                              const isSlideActive = activeSlide === index
                              return (
                                <button
                                  key={`${stripCmsHtml(slide.title)}-${index}`}
                                  type="button"
                                  onClick={() => setActiveSlide(index)}
                                  className={`relative w-full overflow-hidden rounded-2xl border px-3 py-3 text-left transition-all duration-300 ${
                                    isSlideActive
                                      ? 'border-gold/55 bg-gold/[0.09] shadow-[0_0_26px_rgba(212,175,55,0.18)]'
                                      : 'border-white/10 bg-black/25 hover:border-white/25 hover:bg-white/[0.06]'
                                  }`}
                                >
                                  <div className="flex items-start gap-3">
                                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-black/40">
                                      <Image
                                        src={slide.image}
                                        alt={stripCmsHtml(slide.title) || 'Slide preview'}
                                        fill
                                        className="object-cover"
                                        sizes="48px"
                                      />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="font-cinzel text-[9px] uppercase tracking-[0.22em] text-gold/80 line-clamp-1">
                                        {stripCmsHtml(slide.eyebrow)}
                                      </p>
                                      <p className="mt-1 line-clamp-2 font-playfair text-sm text-pearl leading-snug">
                                        {stripCmsHtml(slide.title)}
                                      </p>
                                    </div>
                                  </div>
                                  {isSlideActive && (
                                    <motion.div
                                      key={`slide-progress-${activeSlide}`}
                                      initial={{ scaleX: 0 }}
                                      animate={{ scaleX: 1 }}
                                      transition={{ duration: heroAutoSlideMs / 1000, ease: 'linear' }}
                                      style={{ transformOrigin: 'left center' }}
                                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[linear-gradient(90deg,#c99c28,#f8e9ae,#f2c6c2)]"
                                    />
                                  )}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div className="flex items-center gap-2.5 sm:gap-3">
                          <button
                            type="button"
                            onClick={goToPreviousSlide}
                            className="glass flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full text-pearl transition hover:border-gold/45 hover:text-gold-light active:scale-95"
                            aria-label="Previous banner"
                          >
                            <ChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                          </button>
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            {heroSlides.map((slide: any, index: number) => {
                              const isDotActive = activeSlide === index
                              return (
                                <button
                                  key={`${stripCmsHtml(slide.title)}-${index}`}
                                  type="button"
                                  onClick={() => setActiveSlide(index)}
                                  className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-300 ${
                                    isDotActive ? 'w-8 sm:w-11 bg-white/20' : 'w-2 bg-white/30 hover:bg-white/50'
                                  }`}
                                  aria-label={`Go to banner ${index + 1}`}
                                >
                                  {isDotActive && (
                                    <motion.span
                                      key={`dot-fill-${activeSlide}`}
                                      initial={{ scaleX: 0 }}
                                      animate={{ scaleX: 1 }}
                                      transition={{ duration: heroAutoSlideMs / 1000, ease: 'linear' }}
                                      style={{ transformOrigin: 'left center' }}
                                      className="absolute inset-0 rounded-full bg-[linear-gradient(90deg,#d4af37,#f8e9ae)]"
                                    />
                                  )}
                                </button>
                              )
                            })}
                          </div>
                          <button
                            type="button"
                            onClick={goToNextSlide}
                            className="glass flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full text-pearl transition hover:border-gold/45 hover:text-gold-light active:scale-95"
                            aria-label="Next banner"
                          >
                            <ChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                {/* Signature Atelier Values Strip */}
                <div className="relative border-y border-gold/15 bg-white/[0.02] backdrop-blur-md">
                  <div className="mx-auto max-w-7xl px-4 py-3.5 sm:py-4">
                    <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                      {[
                        { icon: ShieldCheck, title: 'Direct Seoul Imports', sub: '100% Authentic Seal' },
                        { icon: Sparkles, title: 'Glass-Skin Formulas', sub: 'Barrier-First K-Beauty' },
                        { icon: Truck, title: 'Express BD Delivery', sub: 'Free Over ৳2,000' },
                        { icon: Award, title: 'Curated Luxury', sub: 'Gift-Ready Unboxing' },
                      ].map((pillar) => (
                        <div key={pillar.title} className="flex items-center gap-2.5 sm:gap-3">
                          <span className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                            <pillar.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="truncate font-playfair text-xs sm:text-sm font-semibold text-pearl">
                              {pillar.title}
                            </p>
                            <p className="truncate font-cinzel text-[8px] sm:text-[9px] uppercase tracking-[0.18em] text-gold/75">
                              {pillar.sub}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )
          case 'home.categories':
            return (
              <SectionReveal key={section.id}>
                <section className="px-4 py-8 sm:py-16 lg:py-20">
                <div className="mx-auto max-w-7xl">
                  <div className="mb-5 sm:mb-10 text-center">
                    <span className="inline-flex items-center gap-2.5 font-cinzel text-[10px] sm:text-xs uppercase tracking-[0.28em] text-gold/90">
                      <span className="h-px w-5 bg-gold/50" />
                      <CmsRichText content={categoriesData.eyebrow} fallback="Categories" as="span" />
                      <span className="h-px w-5 bg-gold/50" />
                    </span>
                    <h2 className="mt-2 sm:mt-3 font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-pearl">
                      <CmsRichText content={categoriesData.title} fallback="Explore The Beauty Wardrobe" as="span" />
                    </h2>
                    <CmsRichText
                      content={categoriesData.description}
                      as="div"
                      className="mx-auto mt-1.5 sm:mt-3 max-w-2xl font-lora text-xs sm:text-base text-gray-400"
                    />
                  </div>

                  {/* Search Bar */}
                  <div className="mb-5 sm:mb-10 max-w-md sm:max-w-xl mx-auto relative group">
                    <div className="glass flex items-center rounded-full border border-white/10 px-3.5 py-2 sm:px-5 sm:py-3 focus-within:border-gold/40 focus-within:shadow-[0_0_25px_rgba(212,175,55,0.18)] transition-all duration-300">
                      <Search className="h-4 w-4 sm:h-5 sm:w-5 text-gold/70 shrink-0 ml-1" />
                      <input
                        type="text"
                        placeholder="Search categories..."
                        value={categorySearchQuery}
                        onChange={(e) => setCategorySearchQuery(e.target.value)}
                        className="w-full bg-transparent text-white placeholder-gray-400 focus:outline-none px-2 sm:px-4 text-xs sm:text-sm font-light text-center"
                      />
                      {categorySearchQuery && (
                        <button
                          type="button"
                          onClick={() => setCategorySearchQuery('')}
                          className="text-gray-400 hover:text-gold transition-colors mr-1"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>

                  {filteredCategories.length === 0 ? (
                    <div className="text-center py-10 sm:py-14 glass rounded-2xl sm:rounded-[2rem] border border-white/5 max-w-lg mx-auto p-5 sm:p-8">
                      <p className="text-gray-400 text-sm sm:text-base mb-4 font-light">
                        No categories found matching &quot;{categorySearchQuery}&quot;
                      </p>
                      <button
                        type="button"
                        onClick={() => setCategorySearchQuery('')}
                        className={buttonVariants({ variant: 'outline', size: 'sm', className: 'border-gold/30 hover:border-gold hover:text-gold transition-colors' })}
                      >
                        Reset Search
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Desktop Grid View */}
                      <div className="hidden sm:grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {filteredCategories.map((category) => (
                          <div key={category.slug} className="transition-all duration-300">
                            <Link
                              href={`/products?category=${category.slug}`}
                              className="group block overflow-hidden rounded-[2rem] glass luxury-shadow"
                            >
                              <div className="relative aspect-[4/4.6] overflow-hidden">
                                <Image
                                  src={category.image}
                                  alt={stripCmsHtml(category.name)}
                                  fill
                                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                                  onError={(e) => {
                                    const target = e.currentTarget as HTMLImageElement
                                    if (target && !target.src.includes('Cleanser.jpg')) {
                                      target.src = '/categories/Cleanser.jpg'
                                    }
                                  }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[linear-gradient(135deg,rgba(212,175,55,0.12),transparent_45%,rgba(255,255,255,0.08))]" />

                                <div className="absolute inset-x-0 bottom-0 p-6">
                                  <div className="glass inline-flex rounded-full px-3.5 py-1.5 text-[11px] uppercase tracking-[0.26em] text-gold">
                                    Category
                                  </div>
                                  <h3 className="mt-3 font-playfair text-2xl lg:text-3xl font-semibold text-white">
                                    <CmsRichText content={category.name} as="span" />
                                  </h3>
                                  <CmsRichText
                                    content={category.description}
                                    as="div"
                                    className="mt-2 max-w-sm text-sm text-gray-300 line-clamp-2"
                                  />
                                  <div className="mt-4 inline-flex items-center text-xs font-medium uppercase tracking-[0.18em] text-gold">
                                    Shop This Category
                                    <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                                  </div>
                                </div>
                              </div>
                            </Link>
                          </div>
                        ))}
                      </div>

                      {/* Mobile Grid View */}
                      <div className="grid grid-cols-3 gap-x-2.5 gap-y-4 sm:hidden">
                        {filteredCategories.map((category) => (
                          <div key={category.slug} className="transition-all duration-300">
                            <Link
                              href={`/products?category=${category.slug}`}
                              className="group flex flex-col items-center"
                            >
                              <div className="relative w-full aspect-square overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:border-gold/40 luxury-shadow">
                                <Image
                                  src={category.image}
                                  alt={stripCmsHtml(category.name)}
                                  fill
                                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                                  sizes="33vw"
                                  onError={(e) => {
                                    const target = e.currentTarget as HTMLImageElement
                                    if (target && !target.src.includes('Cleanser.jpg')) {
                                      target.src = '/categories/Cleanser.jpg'
                                    }
                                  }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                              </div>
                              <span className="mt-1.5 text-center text-[11px] font-medium leading-tight text-gray-200 group-hover:text-gold transition-colors duration-300 line-clamp-2">
                                <CmsRichText content={category.name} as="span" />
                              </span>
                            </Link>
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </section>
              </SectionReveal>
            )
          case 'home.bestSelling':
          case 'home.bestsellers':
            return (
              <SectionReveal key={section.id} showDivider>
                <section className="px-4 py-8 sm:py-16 lg:py-20 silk-overlay">
                <div className="mx-auto max-w-7xl">
                  <div className="mb-5 sm:mb-10 flex flex-col gap-3 sm:gap-5 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                      <span className="inline-flex items-center gap-2 font-cinzel text-[10px] sm:text-xs uppercase tracking-[0.28em] text-gold/90">
                        <span className="h-px w-4 bg-gold/50" />
                        <CmsRichText content={bestSellingData.eyebrow} fallback="Best Selling" as="span" />
                      </span>
                      <h2 className="mt-2 sm:mt-3 font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-pearl">
                        <CmsRichText content={bestSellingData.title} fallback="Most Loved Formulas" as="span" />
                      </h2>
                      <CmsRichText
                        content={bestSellingData.description}
                        as="div"
                        className="mt-1.5 sm:mt-3 font-lora text-xs sm:text-base text-gray-400"
                      />
                    </div>
                    <Link
                      href={bestSellingData.ctaHref || '/products?sort=popular'}
                      className={buttonVariants({
                        variant: 'outline',
                        className: 'w-fit h-9 px-4 text-xs sm:h-11 sm:px-6 sm:text-sm',
                      })}
                    >
                      {bestSellingData.ctaLabel || 'Explore Bestsellers'}
                    </Link>
                  </div>

                  <>
                    {/* Desktop Beauty Shots View */}
                    <div className="hidden sm:grid mb-8 gap-4 sm:grid-cols-3">
                      {landingBeautyShots.map((shot, idx) => (
                        <div
                          key={`${stripCmsHtml(shot.title)}-${idx}`}
                          className="group relative overflow-hidden rounded-[2rem] glass luxury-shadow transition-all duration-300"
                        >
                          <div className="relative aspect-[4/3]">
                            <Image
                              src={shot.image}
                              alt={stripCmsHtml(shot.title) || 'Beauty shot'}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-110"
                              sizes="(max-width: 768px) 100vw, 33vw"
                              onError={(e) => {
                                const target = e.currentTarget as HTMLImageElement
                                if (target && !target.src.includes('Cleanser.jpg')) {
                                  target.src = '/categories/Cleanser.jpg'
                                }
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                            <div className="absolute bottom-0 left-0 right-0 p-5">
                              <p className="font-playfair text-2xl text-white">
                                <CmsRichText content={shot.title} as="span" />
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Mobile Beauty Shots View */}
                    <div className="grid grid-cols-3 gap-2.5 sm:hidden mb-5">
                      {landingBeautyShots.map((shot, idx) => (
                        <div key={`${stripCmsHtml(shot.title)}-${idx}`} className="group flex flex-col items-center">
                          <div className="relative w-full aspect-square overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] luxury-shadow">
                            <Image
                              src={shot.image}
                              alt={stripCmsHtml(shot.title) || 'Beauty shot'}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                              sizes="33vw"
                              onError={(e) => {
                                const target = e.currentTarget as HTMLImageElement
                                if (target && !target.src.includes('Cleanser.jpg')) {
                                  target.src = '/categories/Cleanser.jpg'
                                }
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                          </div>
                          <span className="mt-1.5 text-center text-[11px] font-medium text-gray-300 line-clamp-1">
                            <CmsRichText content={shot.title} as="span" />
                          </span>
                        </div>
                      ))}
                    </div>
                  </>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-6 xl:grid-cols-4">
                    {bestSellingProducts.map((product) => (
                      <div key={product.id} className="transition-all duration-300">
                        <ProductCard {...product} />
                      </div>
                    ))}
                  </div>
                </div>
              </section>
              </SectionReveal>
            )
          case 'home.featuredProducts':
            return (
              <SectionReveal key={section.id} showDivider>
                <section className="px-4 py-8 sm:py-16 lg:py-20">
                <div className="mx-auto max-w-7xl">
                  <div className="mb-5 sm:mb-10 flex flex-col gap-3 sm:gap-5 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                      <span className="inline-flex items-center gap-2 font-cinzel text-[10px] sm:text-xs uppercase tracking-[0.28em] text-gold/90">
                        <span className="h-px w-4 bg-gold/50" />
                        <CmsRichText content={featuredData.eyebrow} fallback="Curated Selection" as="span" />
                      </span>
                      <h2 className="mt-2 sm:mt-3 font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-pearl">
                        <CmsRichText content={featuredData.title} fallback="Featured Products" as="span" />
                      </h2>
                      <CmsRichText
                        content={featuredData.description}
                        as="div"
                        className="mt-1.5 sm:mt-3 font-lora text-xs sm:text-base text-gray-400"
                      />
                    </div>
                    <Link
                      href={featuredData.ctaHref || '/products?featured=true'}
                      className={buttonVariants({
                        variant: 'gold',
                        className: 'w-fit h-9 px-4 text-xs sm:h-11 sm:px-6 sm:text-sm',
                      })}
                    >
                      {featuredData.ctaLabel || 'View All Featured'}
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5 sm:ml-2 sm:h-4 sm:w-4 shrink-0" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-6 xl:grid-cols-4">
                    {featuredProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: index * 0.06 }}
                      >
                        <ProductCard {...product} />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
              </SectionReveal>
            )
          case 'home.allProductsMini':
            return (
              <SectionReveal key={section.id} showDivider>
                <section className="px-4 py-8 sm:py-16 lg:py-20 silk-overlay">
                <div className="mx-auto max-w-7xl">
                  <div className="mb-5 sm:mb-10 flex flex-col gap-3 sm:gap-5 md:flex-row md:items-end md:justify-between">
                    <div className="max-w-2xl">
                      <span className="text-gold font-cormorant text-xs sm:text-base uppercase tracking-[0.24em] sm:tracking-[0.3em]">
                        <CmsRichText content={allProductsData.eyebrow} fallback="All Products" as="span" />
                      </span>
                      <h2 className="mt-1.5 sm:mt-3 font-playfair text-xl sm:text-4xl md:text-5xl font-bold">
                        <CmsRichText content={allProductsData.title} fallback="Quick Beauty Shelf" as="span" />
                      </h2>
                      <CmsRichText
                        content={allProductsData.description}
                        as="div"
                        className="mt-1.5 sm:mt-3 text-xs sm:text-base text-gray-400"
                      />
                    </div>
                    <Link
                      href={allProductsData.ctaHref || '/products'}
                      className={buttonVariants({
                        variant: 'outline',
                        className: 'w-fit h-9 px-4 text-xs sm:h-11 sm:px-6 sm:text-sm',
                      })}
                    >
                      {allProductsData.ctaLabel || 'View Full Shop'}
                    </Link>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
                    {allProductsMini.map((product, index) => (
                      <motion.div
                        key={`${product.slug}-${index}`}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.35, delay: index * 0.04 }}
                      >
                        <Link
                          href={`/products/${product.slug}`}
                          className="group glass flex items-center gap-2.5 sm:gap-3 rounded-xl sm:rounded-2xl p-2 sm:p-3 transition-all duration-300 hover:border-gold/30 hover:glow-gold"
                        >
                          <div className="relative h-14 w-14 sm:h-20 sm:w-20 flex-shrink-0 overflow-hidden rounded-lg sm:rounded-xl bg-black/40">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover transition-transform duration-500 group-hover:scale-110"
                              sizes="(max-width: 640px) 64px, 96px"
                              onError={(e) => {
                                const target = e.currentTarget as HTMLImageElement
                                if (target && !target.src.includes('Cleanser.jpg')) {
                                  target.src = '/categories/Cleanser.jpg'
                                }
                              }}
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gold/75">
                              Premium
                            </p>
                            <h3 className="mt-0.5 sm:mt-1 line-clamp-2 text-xs sm:text-sm font-medium text-white group-hover:text-gold transition-colors">
                              {product.name}
                            </h3>
                            <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm font-semibold text-gold">
                              {product.price}
                            </p>
                          </div>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
              </SectionReveal>
            )
          case 'home.gallery':
            return (
              <SectionReveal key={section.id} showDivider>
                <section className="relative px-4 py-8 sm:py-16 lg:py-20">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.14),transparent_45%),radial-gradient(circle_at_bottom,rgba(255,255,255,0.05),transparent_55%)]" />
                <div className="mx-auto max-w-7xl">
                  <div className="mb-5 sm:mb-10 text-center">
                    <span className="text-gold font-cormorant text-xs sm:text-base uppercase tracking-[0.24em] sm:tracking-[0.3em]">
                      <CmsRichText content={galleryData.eyebrow} fallback="Luxury Moodboard" as="span" />
                    </span>
                    <h2 className="mt-1.5 sm:mt-3 font-playfair text-xl sm:text-4xl md:text-5xl font-bold">
                      <CmsRichText content={galleryData.title} fallback="The Princess Edit" as="span" />
                    </h2>
                    <CmsRichText
                      content={galleryData.description}
                      as="div"
                      className="mx-auto mt-1.5 sm:mt-3 max-w-2xl text-xs sm:text-base text-gray-400"
                    />
                  </div>

                  <>
                    {/* Desktop Gallery View */}
                    <div className="hidden sm:grid grid-cols-1 gap-4 md:grid-cols-2 md:auto-rows-[230px] xl:grid-cols-4 xl:auto-rows-[215px]">
                      {normalizedGalleryImages.map((item, index) => {
                        const mergedSpan = typeof item?.span === 'string' ? item.span.trim() : ''
                        const plainTitle = stripCmsHtml(item.title)
                        return (
                          <motion.div
                            key={`${item?.image ?? 'gallery'}-${index}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.45, delay: index * 0.05 }}
                            className={mergedSpan}
                          >
                            <Link
                              href={`/products?flag=${encodeURIComponent(plainTitle)}`}
                              className="group relative block h-full min-h-[220px] overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] p-[1px] transition-all duration-300 hover:border-gold/50 hover:shadow-[0_0_40px_rgba(212,175,55,0.20)] cursor-pointer"
                            >
                              <div className="relative h-full overflow-hidden rounded-[calc(2rem-1px)] bg-black/80">
                                <Image
                                  src={item.image}
                                  alt={plainTitle || 'Gallery image'}
                                  fill
                                  className="object-cover opacity-95 transition-transform duration-700 group-hover:scale-110"
                                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                                  onError={(e) => {
                                    const target = e.currentTarget as HTMLImageElement
                                    if (target && !target.src.includes('Cleanser.jpg')) {
                                      target.src = '/categories/Cleanser.jpg'
                                    }
                                  }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[linear-gradient(135deg,rgba(212,175,55,0.18),transparent_45%,rgba(255,255,255,0.06))]" />
                                <div className="absolute left-5 top-5">
                                  <span className="inline-flex rounded-full border border-white/10 bg-black/45 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.26em] text-gold/85 backdrop-blur">
                                    <CmsRichText content={item.subtitle} as="span" />
                                  </span>
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-5 flex items-end justify-between">
                                  <div>
                                    <h3 className="font-playfair text-2xl font-semibold text-white group-hover:text-gold transition-colors">
                                      <CmsRichText content={item.title} as="span" />
                                    </h3>
                                    <div className="mt-3 h-px w-16 bg-gradient-to-r from-gold/70 to-transparent transition-all duration-300 group-hover:w-28" />
                                  </div>
                                  <span className="inline-flex items-center text-xs font-semibold uppercase tracking-wider text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    Explore →
                                  </span>
                                </div>
                              </div>
                            </Link>
                          </motion.div>
                        )
                      })}
                    </div>

                    {/* Mobile Gallery View */}
                    <div className="grid grid-cols-3 gap-x-2.5 gap-y-4 sm:hidden">
                      {normalizedGalleryImages.map((item, index) => {
                        const plainTitle = stripCmsHtml(item.title)
                        return (
                          <motion.div
                            key={`${item?.image ?? 'gallery'}-${index}`}
                            initial={{ opacity: 0, scale: 0.94 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.3, delay: index * 0.03 }}
                          >
                            <Link
                              href={`/products?flag=${encodeURIComponent(plainTitle)}`}
                              className="group flex flex-col items-center cursor-pointer"
                            >
                              <div className="relative w-full aspect-square overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] transition-all duration-300 group-hover:border-gold/60 luxury-shadow">
                                <Image
                                  src={item.image}
                                  alt={plainTitle || 'Gallery image'}
                                  fill
                                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                                  sizes="33vw"
                                  onError={(e) => {
                                    const target = e.currentTarget as HTMLImageElement
                                    if (target && !target.src.includes('Cleanser.jpg')) {
                                      target.src = '/categories/Cleanser.jpg'
                                    }
                                  }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
                              </div>
                              <span className="mt-1.5 text-center text-[11px] font-medium leading-tight text-gray-200 group-hover:text-gold transition-colors duration-300 line-clamp-2">
                                <CmsRichText content={item.title} as="span" />
                              </span>
                            </Link>
                          </motion.div>
                        )
                      })}
                    </div>
                  </>
                </div>
              </section>
              </SectionReveal>
            )
          case 'home.brands':
            return (
              <SectionReveal key={section.id} showDivider>
                <section className="py-8 sm:py-16 lg:py-20 px-4">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-5 sm:mb-12">
                    <span className="inline-flex items-center gap-2.5 font-cinzel text-[10px] sm:text-xs tracking-[0.28em] text-gold/90 uppercase">
                      <span className="h-px w-5 bg-gold/50" />
                      <CmsRichText content={brandsData.eyebrow} fallback="Premium Brands" as="span" />
                      <span className="h-px w-5 bg-gold/50" />
                    </span>
                    <h2 className="font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-pearl mt-2 sm:mt-3">
                      <CmsRichText content={brandsData.title} fallback="Featured Korean Brands" as="span" />
                    </h2>
                    <CmsRichText
                      content={brandsData.description}
                      fallback="A curated lineup of iconic Korean beauty names trusted for glow, hydration, barrier care, and elevated daily rituals."
                      as="div"
                      className="mx-auto mt-1.5 sm:mt-3 max-w-2xl font-lora text-xs sm:text-base text-gray-400"
                    />
                  </div>

                  <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1fr_1.2fr] lg:items-stretch">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.45 }}
                      className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_35%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-[1px]"
                    >
                      <div className="relative h-full min-h-[210px] sm:min-h-[380px] overflow-hidden rounded-[calc(1rem-1px)] sm:rounded-[calc(2rem-1px)] bg-black/80">
                        <Image
                          src={
                            brandsData.heroImage ||
                            'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&h=1500&fit=crop&auto=format'
                          }
                          alt={brandsData.heroImageAlt || 'Premium Korean beauty campaign'}
                          fill
                          className="object-cover opacity-45"
                          sizes="(max-width: 1024px) 100vw, 40vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                        <div className="relative z-10 flex h-full flex-col justify-end p-5 sm:p-8 md:p-10">
                          <span className="inline-flex w-fit rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[10px] sm:px-4 sm:py-1.5 sm:text-xs uppercase tracking-[0.24em] text-gold">
                            <CmsRichText content={brandsData.heroBadge} fallback="Trusted Brand Edit" as="span" />
                          </span>
                          <h3 className="mt-3 sm:mt-5 max-w-lg font-playfair text-xl sm:text-3xl font-semibold leading-snug text-white md:text-4xl">
                            <CmsRichText
                              content={brandsData.heroTitle}
                              fallback="Curated Korean beauty brands with a cleaner, more elevated presentation."
                              as="span"
                            />
                          </h3>
                          <CmsRichText
                            content={brandsData.heroDescription}
                            fallback="We handpick globally loved K-beauty names known for barrier care, hydration, and luminous skin results, then present them in a luxury retail atmosphere."
                            as="div"
                            className="mt-2 sm:mt-4 max-w-xl text-xs sm:text-base leading-relaxed text-gray-300"
                          />
                        </div>
                      </div>
                    </motion.div>

                    <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                      {featuredBrands.map((brand, index) => (
                        <motion.div
                          key={`${brand}-${index}`}
                          initial={{ opacity: 0, y: 16 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.35, delay: index * 0.04 }}
                          className="group rounded-2xl sm:rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-[1px] transition-all duration-300 hover:border-gold/30 hover:shadow-[0_0_24px_rgba(212,175,55,0.1)]"
                        >
                          <Link
                            href={`/products?brand=${encodeURIComponent(brand)}`}
                            className="flex h-full items-center gap-2.5 sm:gap-4 rounded-[calc(1rem-1px)] sm:rounded-[calc(1.5rem-1px)] bg-black/70 px-3 py-3 sm:px-5 sm:py-4 backdrop-blur-xl"
                          >
                            <div className="flex h-9 w-9 sm:h-12 sm:w-12 flex-shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 font-cormorant text-xs sm:text-base uppercase tracking-[0.18em] text-gold">
                              {String(brand)
                                .split(' ')
                                .map((part: string) => part[0])
                                .join('')
                                .slice(0, 2)}
                            </div>
                            <div className="min-w-0">
                              <p className="truncate font-playfair text-sm sm:text-lg text-white transition-colors group-hover:text-gold">
                                {brand}
                              </p>
                              <p className="mt-0.5 text-[9px] sm:text-[11px] uppercase tracking-[0.2em] text-gray-500">
                                Korean Beauty
                              </p>
                            </div>
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
              </SectionReveal>
            )
          case 'home.concerns':
            return (
              <SectionReveal key={section.id} showDivider>
                <section className="py-8 sm:py-16 lg:py-20 px-4 silk-overlay">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-5 sm:mb-12">
                    <span className="inline-flex items-center gap-2.5 font-cinzel text-[10px] sm:text-xs tracking-[0.28em] text-gold/90 uppercase">
                      <span className="h-px w-5 bg-gold/50" />
                      <CmsRichText content={concernsData.eyebrow} fallback="Personalized Care" as="span" />
                      <span className="h-px w-5 bg-gold/50" />
                    </span>
                    <h2 className="font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-pearl mt-2 sm:mt-3">
                      <CmsRichText content={concernsData.title} fallback="Shop by Skin Concern" as="span" />
                    </h2>
                    <CmsRichText
                      content={concernsData.description}
                      fallback="Find your perfect solution in one click. We’ll show products curated around your skin goals."
                      as="div"
                      className="mx-auto mt-1.5 sm:mt-3 max-w-2xl font-lora text-xs sm:text-base text-gray-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3 lg:grid-cols-6">
                    {concerns.map((concern: any, index: number) => {
                      const plainName = stripCmsHtml(concern.name)
                      const concernSlug = plainName
                        .toLowerCase()
                        .trim()
                        .replace(/\s+/g, '-')
                      const hint =
                        concernHints[plainName.toLowerCase().trim()] ?? 'Curated routine'

                      return (
                        <motion.div
                          key={`${plainName}-${index}`}
                          initial={{ opacity: 0, y: 16 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{ duration: 0.35, delay: index * 0.04 }}
                        >
                          <Link
                            href={`/products?concern=${concernSlug}`}
                            className="group relative flex h-full min-h-[116px] sm:min-h-[160px] flex-col items-center justify-center gap-2.5 sm:gap-3.5 overflow-hidden rounded-2xl sm:rounded-[1.75rem] border border-white/10 bg-black/50 px-3 py-4 sm:px-5 sm:py-6 text-center transition-all duration-300 hover:border-gold/30 hover:shadow-[0_0_32px_rgba(212,175,55,0.10)]"
                          >
                            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[linear-gradient(135deg,rgba(212,175,55,0.10),transparent_45%,rgba(255,255,255,0.06))]" />
                            <div className="relative z-10 flex h-11 w-11 sm:h-14 sm:w-14 items-center justify-center rounded-xl sm:rounded-[1.25rem] border border-gold/20 bg-gold/10 text-xl sm:text-3xl">
                              {concern.icon}
                            </div>
                            <div className="relative z-10">
                              <p className="font-playfair text-sm sm:text-lg text-white transition-colors group-hover:text-gold">
                                {plainName}
                              </p>
                              <p className="mt-1 text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                {hint}
                              </p>
                            </div>
                          </Link>
                        </motion.div>
                      )
                    })}
                  </div>

                  <div className="mt-6 sm:mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                    <Link
                      href="/products"
                      className={buttonVariants({
                        variant: 'gold',
                        className:
                          'h-9 px-4 text-[11px] sm:h-11 sm:px-6 sm:text-xs uppercase tracking-[0.18em]',
                      })}
                    >
                      Browse All Products
                      <ArrowRight className="ml-1.5 h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                    <Link
                      href="/concerns"
                      className={buttonVariants({
                        variant: 'outline',
                        className:
                          'h-9 px-4 text-[11px] sm:h-11 sm:px-6 sm:text-xs uppercase tracking-[0.18em]',
                      })}
                    >
                      Explore Concerns
                    </Link>
                  </div>
                </div>
              </section>
              </SectionReveal>
            )
          case 'home.reviews':
            return (
              <SectionReveal key={section.id} showDivider>
                <section className="py-8 sm:py-16 lg:py-20 px-4">
                <div className="max-w-7xl mx-auto">
                  <div className="text-center mb-6 sm:mb-12">
                    <span className="inline-flex items-center gap-2.5 font-cinzel text-[10px] sm:text-xs tracking-[0.28em] text-gold/90 uppercase">
                      <span className="h-px w-5 bg-gold/50" />
                      <CmsRichText content={reviewsData.eyebrow} fallback="Verified Love" as="span" />
                      <span className="h-px w-5 bg-gold/50" />
                    </span>
                    <h2 className="font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-pearl mt-2 sm:mt-3">
                      <CmsRichText content={reviewsData.title} fallback="Customer Reviews" as="span" />
                    </h2>
                    <CmsRichText
                      content={reviewsData.description}
                      as="div"
                      className="mx-auto mt-1.5 sm:mt-3 max-w-2xl font-lora text-xs sm:text-base text-gray-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {customerReviews.map((review, index) => (
                      <motion.div
                        key={`${review.name}-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: index * 0.06 }}
                        className="luxury-card rounded-2xl sm:rounded-[2rem] p-4 sm:p-7 flex flex-col"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div className="relative h-11 w-11 sm:h-14 sm:w-14 shrink-0 overflow-hidden rounded-full border border-gold/30">
                              <Image
                                src={review.image}
                                alt={review.name}
                                fill
                                className="object-cover"
                                sizes="56px"
                              />
                            </div>
                            <div className="min-w-0">
                              <h3 className="font-playfair text-base sm:text-xl text-pearl truncate">{review.name}</h3>
                              <p className="mt-0.5 font-cinzel text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-gold/80">
                                {review.location} · Verified Buyer
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-0.5 text-gold shrink-0">
                            {Array.from({ length: Number(review.rating) || 5 }).map((_, starIndex) => (
                              <span key={starIndex} className="text-xs sm:text-base">
                                ★
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="relative mt-5 hidden sm:block overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03]">
                          <div className="relative aspect-[16/9]">
                            <Image
                              src={review.image}
                              alt={`${review.name} beauty portrait`}
                              fill
                              className="object-cover opacity-75"
                              sizes="(max-width: 1280px) 50vw, 33vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                          </div>
                        </div>

                        <span aria-hidden="true" className="mt-3 sm:mt-5 font-cormorant text-3xl sm:text-4xl leading-none text-gold/45">
                          “
                        </span>
                        <h4 className="-mt-1 font-playfair text-base sm:text-xl leading-snug text-pearl">
                          <CmsRichText content={review.title} as="span" />
                        </h4>
                        <CmsRichText
                          content={review.review}
                          as="div"
                          className="mt-2 sm:mt-2.5 font-lora text-xs sm:text-sm leading-relaxed text-gray-300"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
              </SectionReveal>
            )
          case 'home.newsletter':
            return (
              <SectionReveal key={section.id} showDivider>
                <section className="py-8 sm:py-16 lg:py-20 px-4">
                <div className="max-w-6xl mx-auto">
                  <div className="grid items-center gap-5 sm:gap-8 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="grid grid-cols-2 gap-3 sm:gap-4">
                      {newsletterImages.map((shot: any, index: number) => (
                        <motion.div
                          key={`${stripCmsHtml(shot.title)}-newsletter-${index}`}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.4, delay: index * 0.06 }}
                          className={`group relative overflow-hidden rounded-2xl sm:rounded-[2rem] luxury-card ${index === 0 ? 'sm:translate-y-4' : ''
                            }`}
                        >
                          <div className="relative aspect-[4/3] sm:aspect-[4/5]">
                            <Image
                              src={shot.image}
                              alt={stripCmsHtml(shot.title) || 'Newsletter showcase'}
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                              sizes="(max-width: 1024px) 50vw, 25vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="luxury-card rounded-2xl sm:rounded-3xl p-5 sm:p-10 text-center glow-gold">
                      <span className="inline-flex items-center gap-2 font-cinzel text-[10px] sm:text-xs tracking-[0.28em] text-gold uppercase">
                        <Sparkles className="h-3 w-3 text-gold" />
                        <CmsRichText content={newsletterData.eyebrow} fallback="Stay Updated" as="span" />
                      </span>
                      <h2 className="font-playfair text-xl sm:text-3xl md:text-4xl font-bold text-pearl mt-2.5 sm:mt-3 mb-2.5 sm:mb-4">
                        <CmsRichText content={newsletterData.title} fallback="Subscribe to Our Newsletter" as="span" />
                      </h2>
                      <CmsRichText
                        content={newsletterData.description}
                        fallback="Get exclusive offers, skincare tips, and be the first to know about new arrivals."
                        as="div"
                        className="font-lora text-xs sm:text-base text-gray-400 mb-5 sm:mb-7"
                      />
                      <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 max-w-lg mx-auto">
                        <input
                          type="email"
                          required
                          value={newsletterEmail}
                          onChange={(e) => setNewsletterEmail(e.target.value)}
                          placeholder="Enter your email"
                          className="h-10 sm:h-12 flex-1 px-4 sm:px-5 text-xs sm:text-sm bg-black/60 border border-white/15 rounded-full text-pearl placeholder-gray-400 focus:outline-none focus:border-gold transition-colors"
                        />
                        <button
                          type="submit"
                          disabled={subscribing}
                          className={buttonVariants({
                            variant: 'gold',
                            className: 'h-10 sm:h-12 px-5 sm:px-7 text-xs sm:text-sm',
                          })}
                        >
                          {subscribing ? 'Joining...' : newsletterData.buttonLabel || 'Subscribe'}
                        </button>
                      </form>
                    </div>
                  </div>
                </div>
              </section>
              </SectionReveal>
            )
          default:
            return null
        }
      })}
    </main>
  )
}
