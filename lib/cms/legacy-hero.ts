import heroSlides from './hero-slides.json'

// Previously seeded CMS pages retain these slides. Only replace unchanged defaults.
const originalSlides = [
  {
    eyebrow: 'Luxury K-Beauty',
    title: 'Glossy Rituals For Radiant Skin',
    description:
      'Discover authentic Korean skincare and cosmetics curated for modern beauty lovers in Bangladesh.',
    accent:
      'Exclusive Seoul bestsellers, barrier icons, and silky formulas in one luxury destination.',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1600&q=80',
    primaryHref: '/products',
    primaryLabel: 'Shop The Collection',
    secondaryHref: '/products?featured=true',
    secondaryLabel: 'View Featured',
  },
  {
    eyebrow: 'Glass Skin Edit',
    title: 'Hydration That Looks Like Light',
    description:
      'Build a glow-first routine with Snail Mucin, 5D Hyaluronic Acid, and Hanbang essences from iconic Korean brands.',
    accent:
      'Shop glossy textures and barrier-loving formulas for luminous skin.',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1600&q=80',
    primaryHref: '/products?concern=glass-skin',
    primaryLabel: 'Shop Glass Skin',
    secondaryHref: '/products?category=serum-essence',
    secondaryLabel: 'Explore Serums',
  },
  {
    eyebrow: 'Flash Beauty Drop',
    title: 'New Season. New Princess Energy.',
    description:
      'Elevate your beauty shelf with trending Korean skincare, viral sunscreens, and limited-time luxury offers.',
    accent:
      'Use code GLOW10 for 10% off orders over ৳2,000 + free nationwide delivery.',
    image:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80',
    primaryHref: '/products?onSale=true',
    primaryLabel: 'Shop Offers',
    secondaryHref: '/about',
    secondaryLabel: 'Our Story',
  },
]

export function resolveHero(data: { slides?: typeof originalSlides, autoSlideMs?: number }) {
  const saved = data.slides
  if (!Array.isArray(saved) || !saved.length) return { slides: heroSlides, autoSlideMs: 0 }
  const unchanged = saved.length === originalSlides.length && originalSlides.every((original, i) =>
    Object.entries(original).every(([key, value]) => saved[i]?.[key as keyof typeof original] === value)
  )
  return unchanged
    ? { slides: heroSlides, autoSlideMs: data.autoSlideMs === 5000 ? 0 : data.autoSlideMs }
    : { slides: saved, autoSlideMs: data.autoSlideMs }
}
