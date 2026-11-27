const fs = require('fs')
const path = require('path')
const mongoose = require('mongoose')
const demoData = require('../lib/demo-seed-data.json')

function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local')
  if (!fs.existsSync(envPath)) {
    console.error('.env.local file not found at', envPath)
    process.exit(1)
  }
  const content = fs.readFileSync(envPath, 'utf8')
  const env = {}
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const idx = trimmed.indexOf('=')
    if (idx === -1) continue
    const key = trimmed.slice(0, idx).trim()
    let val = trimmed.slice(idx + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    env[key] = val
  }
  return env
}

function buildCmsPages() {
  const bySlug = new Map(demoData.products.map((p) => [p.slug, p]))
  const toCard = (slug) => {
    const p = bySlug.get(slug)
    if (!p) return null
    const primary = p.images.find((i) => i.isPrimary) || p.images[0]
    return {
      id: p.id,
      productId: p.id,
      name: p.name,
      slug: p.slug,
      image: primary ? primary.url : '/categories/Cleanser.jpg',
      price: p.price,
      salePrice: p.salePrice,
      rating: p.rating,
      reviewCount: p.reviewCount,
      featured: p.featured,
      trending: p.trending,
      onSale: p.onSale,
      stock: p.stock,
    }
  }

  const bestSelling = [
    'beauty-of-joseon-relief-sun-rice-probiotics',
    'cosrx-advanced-snail-96-mucin-power-essence',
    'anua-heartleaf-77-soothing-toner',
    'cosrx-low-ph-good-morning-cleanser',
  ]
    .map(toCard)
    .filter(Boolean)

  const featuredProducts = [
    'skin1004-madagascar-centella-ampoule',
    'anua-niacinamide-10-txa-4-dark-spot-serum',
    'torriden-dive-in-hyaluronic-acid-serum',
    'royal-glass-skin-4-step-k-beauty-kit',
  ]
    .map(toCard)
    .filter(Boolean)

  const allProductsMini = [
    { name: 'Snail 96 Mucin Essence', slug: 'cosrx-advanced-snail-96-mucin-power-essence' },
    { name: 'BOJ Relief Sun SPF50+', slug: 'beauty-of-joseon-relief-sun-rice-probiotics' },
    { name: 'Anua Heartleaf 77% Toner', slug: 'anua-heartleaf-77-soothing-toner' },
    { name: 'Some By Mi Miracle Toner', slug: 'some-by-mi-aha-bha-pha-30-days-miracle-toner' },
    { name: 'SKIN1004 Centella Ampoule', slug: 'skin1004-madagascar-centella-ampoule' },
    { name: 'Laneige Berry Lip Mask', slug: 'laneige-lip-sleeping-mask-berry' },
    { name: 'Torriden DIVE-IN Serum', slug: 'torriden-dive-in-hyaluronic-acid-serum' },
    { name: 'Round Lab Dokdo Lotion', slug: 'round-lab-dokdo-tone-softening-lotion' },
  ]
    .map((entry) => {
      const p = bySlug.get(entry.slug)
      if (!p) return null
      const primary = p.images.find((i) => i.isPrimary) || p.images[0]
      const activePrice = p.salePrice || p.price
      return {
        name: entry.name,
        slug: p.slug,
        image: primary ? primary.url : '/categories/Cleanser.jpg',
        price: `৳${activePrice.toLocaleString()}`,
      }
    })
    .filter(Boolean)

  return [
    {
      key: 'home',
      title: 'Home Page',
      sections: [
        {
          id: 'home_hero',
          type: 'home.hero',
          enabled: true,
          data: {
            autoSlideMs: 5000,
            particles: [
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
            ],
            slides: [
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
                accent: 'Shop glossy textures and barrier-loving formulas for luminous skin.',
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
            ],
          },
        },
        {
          id: 'home_categories',
          type: 'home.categories',
          enabled: true,
          data: {
            eyebrow: 'Categories',
            title: 'Shop By Category',
            description: 'Curated Korean skincare essentials for every step of your ritual.',
            items: demoData.categories
              .filter((c) => c.featured)
              .map((c) => ({
                name: c.name,
                slug: c.slug,
                image: c.image,
                description: `Explore authentic Korean ${c.name.toLowerCase()} essentials.`,
              })),
          },
        },
        {
          id: 'home_best_selling',
          type: 'home.bestSelling',
          enabled: true,
          data: {
            eyebrow: 'Best Selling',
            title: 'Best Selling Essentials',
            description:
              'Shop the Korean icons customers repurchase for barrier comfort and glass-skin glow.',
            ctaHref: '/products?sort=best-selling',
            ctaLabel: 'Explore Best Selling',
            beautyShots: [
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
            ],
            products: bestSelling,
          },
        },
        {
          id: 'home_featured_products',
          type: 'home.featuredProducts',
          enabled: true,
          data: {
            eyebrow: 'Featured',
            title: 'Featured Products',
            description:
              'A curated luxury edit of viral K-beauty serums, barrier creams, and gift kits.',
            ctaHref: '/products?featured=true',
            ctaLabel: 'Browse Featured',
            products: featuredProducts,
          },
        },
        {
          id: 'home_all_products_mini',
          type: 'home.allProductsMini',
          enabled: true,
          data: {
            eyebrow: 'All Products',
            title: 'Curated K-Beauty Highlights',
            description: 'A quick peek into our authentic Korean skincare shelf.',
            items: allProductsMini,
          },
        },
        {
          id: 'home_gallery',
          type: 'home.gallery',
          enabled: true,
          data: {
            eyebrow: 'Gallery',
            title: 'Luxury Beauty Gallery',
            description: 'Editorial imagery that matches the mood of your K-beauty routine.',
            items: [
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
            ],
          },
        },
        {
          id: 'home_featured_brands',
          type: 'home.brands',
          enabled: true,
          data: {
            eyebrow: 'Brands',
            title: 'Featured Korean Brands',
            description:
              'Discover the authentic Seoul icons behind Castle of Princess, selected for modern glow rituals.',
            brands: demoData.brands,
          },
        },
        {
          id: 'home_concerns',
          type: 'home.concerns',
          enabled: true,
          data: {
            eyebrow: 'Shop by Concern',
            title: 'Find Your Perfect Solution',
            items: [
              { name: 'Acne', icon: '🔥' },
              { name: 'Dry Skin', icon: '💧' },
              { name: 'Oily Skin', icon: '⚡' },
              { name: 'Sensitive', icon: '🌸' },
              { name: 'Glass Skin', icon: '✨' },
              { name: 'Dark Spots', icon: '🌙' },
            ],
          },
        },
        {
          id: 'home_reviews',
          type: 'home.reviews',
          enabled: true,
          data: {
            eyebrow: 'Customer Reviews',
            title: 'Loved By Beauty Customers',
            description:
              'Real feedback from customers who trust Castle of Princess for authentic Korean skincare and cosmetics.',
            items: [
              {
                name: 'Nusrat Jahan',
                location: 'Dhaka',
                rating: 5,
                image:
                  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&auto=format',
                title: 'The products feel genuinely premium',
                review:
                  'My order arrived beautifully packed and every product felt authentic. The COSRX Snail 96 essence completely transformed my skin texture within weeks.',
              },
              {
                name: 'Farzana Ahmed',
                location: 'Chattogram',
                rating: 5,
                image:
                  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&auto=format',
                title: 'Zero white cast Korean SPF!',
                review:
                  'Beauty of Joseon Relief Sun and Laneige Berry Lip Mask were 100% original and arrived super fast. I loved how easy it was to shop by skin concern.',
              },
              {
                name: 'Sadia Rahman',
                location: 'Sylhet',
                rating: 5,
                image:
                  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&auto=format',
                title: 'Best K-beauty store I have tried',
                review:
                  'I ordered Anua Heartleaf Toner, Torriden DIVE-IN Serum, and Round Lab Dokdo Lotion. Everything was sealed and authentic, and my skin has never looked this calm.',
              },
            ],
          },
        },
        {
          id: 'home_newsletter',
          type: 'home.newsletter',
          enabled: true,
          data: {
            eyebrow: 'Newsletter',
            title: 'Stay in the Glow Loop',
            description:
              'Get early access to new Seoul arrivals, brand drops, and exclusive offers curated for Bangladesh.',
            images: [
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
            ],
          },
        },
      ],
    },
    {
      key: 'brands',
      title: 'Brands Page',
      sections: [
        {
          id: 'brands_hero',
          type: 'brands.hero',
          enabled: true,
          data: {
            badge: 'Brand Library',
            title: 'Curated Korean beauty brands for a more elevated skincare ritual.',
            description:
              'Discover the authentic Seoul icons behind Castle of Princess, selected for visible results, luxurious textures, and formulas that fit modern skincare needs in Bangladesh.',
            primaryHref: '/products?sort=featured',
            primaryLabel: 'Shop Brand Edit',
            secondaryHref: '/concerns',
            secondaryLabel: 'Explore Skin Concerns',
            heroImage:
              'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1200&h=1500&fit=crop&auto=format',
            sideCardEyebrow: 'Luxury Selection',
            sideCardTitle: 'Modern K-beauty icons with a polished, editorial finish.',
          },
        },
        {
          id: 'brands_promises',
          type: 'brands.promises',
          enabled: true,
          data: {
            items: [
              {
                title: 'Authentic Sourcing',
                description:
                  'Direct from trusted Korean beauty houses with verified batch codes and luxury presentation.',
                icon: 'ShieldCheck',
              },
              {
                title: 'Concern-Based Selection',
                description:
                  'Chosen for acne, dark spots, sensitivity, hydration, brightening, and barrier support.',
                icon: 'Sparkles',
              },
              {
                title: 'Premium Results',
                description:
                  'Each brand is selected for weightless texture, silky finish, and visible skin confidence.',
                icon: 'Star',
              },
            ],
          },
        },
        {
          id: 'brands_grid',
          type: 'brands.grid',
          enabled: true,
          data: {
            eyebrow: 'Featured Brands',
            title: 'Discover Your Signature Routine',
            description:
              "Each brand card leads into a product discovery flow tailored around that label's bestselling aesthetic and ingredient philosophy.",
            items: [
              {
                name: 'COSRX',
                tagline: 'Barrier-first essentials with cult-favorite actives.',
                description:
                  'Known for skin-repairing Snail 96 Mucin icons and low-pH daily cleansers that fit Bangladeshi routines.',
                image:
                  'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=1200&h=1400&fit=crop&auto=format',
                specialties: ['Barrier Repair', 'Snail Mucin', 'Acne Care'],
              },
              {
                name: 'Beauty of Joseon',
                tagline: 'Hanbang-inspired glow care with elegant textures.',
                description:
                  'Celebrated worldwide for rice, ginseng, and propolis formulas including the viral Relief Sun SPF50+.',
                image:
                  'https://images.unsplash.com/photo-1619451334792-150fd785ee74?w=1200&h=1400&fit=crop&auto=format',
                specialties: ['Hanbang', 'UV Protection', 'Brightening'],
              },
              {
                name: 'Anua',
                tagline: 'Modern calming care for sensitive, stressed skin.',
                description:
                  'Heartleaf-rich and TXA-powered minimal formulas designed to soothe redness, refine pores, and fade spots.',
                image:
                  'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1200&h=1400&fit=crop&auto=format',
                specialties: ['Heartleaf', 'Dark Spots', 'Pore Care'],
              },
              {
                name: 'SKIN1004',
                tagline: 'Pure Madagascar Centella for calm, resilient barriers.',
                description:
                  'Minimalist, hypoallergenic Cica ampoules and ceramide gel-creams loved by sensitive skin worldwide.',
                image:
                  'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1200&h=1400&fit=crop&auto=format',
                specialties: ['Pure Centella', 'Redness Relief', 'Ceramides'],
              },
              {
                name: 'Round Lab',
                tagline: 'Comforting mineral hydration with a clean, airy feel.',
                description:
                  'Ulleungdo deep sea water and Inje birch sap formulas that quench skin and fortify moisture barriers.',
                image:
                  'https://images.unsplash.com/photo-1617897903246-719242758050?w=1200&h=1400&fit=crop&auto=format',
                specialties: ['Deep Sea Water', 'Birch SPF', 'Barrier Support'],
              },
              {
                name: 'Torriden',
                tagline: 'Seoul’s #1 5D Hyaluronic Acid hydration specialist.',
                description:
                  'Clean, vegan, featherlight serums engineered for instant plumping and zero-stickiness glass skin.',
                image:
                  'https://images.unsplash.com/photo-1556229010-aa3f7ff66b24?w=1200&h=1400&fit=crop&auto=format',
                specialties: ['5D Hyaluronic', 'Glass Skin', 'Vegan'],
              },
              {
                name: 'Laneige',
                tagline: 'Indulgent overnight moisture and glossy lip rituals.',
                description:
                  'Pioneers of Water Science™ sleeping masks and the iconic Berry Lip Sleeping Mask.',
                image:
                  'https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=1200&h=1400&fit=crop&auto=format',
                specialties: ['Sleeping Masks', 'Lip Care', 'Probiotics'],
              },
              {
                name: 'Some By Mi',
                tagline: 'AHA/BHA/PHA treatment icons for clear, smooth pores.',
                description:
                  'Targeted chemical exfoliation and tea tree formulas trusted for acne-prone and textured skin.',
                image:
                  'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=1200&h=1400&fit=crop&auto=format',
                specialties: ['AHA/BHA/PHA', 'Pore Refining', 'Acne Control'],
              },
              {
                name: 'Innisfree',
                tagline: 'Jeju Island botanicals crafted for fresh, balanced skin.',
                description:
                  'Home to the iconic Jeju Volcanic Pore Clay Mask for weekly oil control and deep detoxification.',
                image:
                  'https://images.unsplash.com/photo-1598452963314-b09f397a5c48?w=1200&h=1400&fit=crop&auto=format',
                specialties: ['Jeju Volcanic', 'Oil Control', 'Clay Detox'],
              },
            ],
          },
        },
      ],
    },
  ]
}

const seedBlogPosts = [
  {
    slug: 'seoul-glass-skin-blueprint-2026',
    title: 'Seoul Glass Skin Blueprint: The 5-Step K-Beauty Ritual for 2026',
    excerpt:
      'Master the modern Korean glass-skin routine with snail mucin, 5D hyaluronic acid, and zero-white-cast rice sunscreen tailored for Bangladesh.',
    category: 'Featured',
    tags: ['Glass Skin', 'Snail Mucin', '5-Step Ritual', 'K-Beauty 2026'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400&h=1100&fit=crop&auto=format',
      alt: 'Seoul Glass Skin 5-Step K-Beauty Ritual',
    },
    contentMarkdown: `## Why modern K-beauty favors smart 5-step layering

Gone are the days of juggling twelve heavy creams at once. In 2026, Seoul dermatologists focus on five high-performing, barrier-respecting layers that let skin breathe even in warm, humid climates.

## Build cushiony hydration from water to seal

1. **Gentle Cleanse**: Remove buildup without stripping natural lipids using a low-pH cleanser like COSRX Low pH Good Morning Cleanser.
2. **Soothing Toner**: Pat in Anua Heartleaf 77% Soothing Toner on damp skin to calm redness and rebalance pH.
3. **Glow Essence / Serum**: Layer COSRX Snail 96 Mucin Power Essence or Torriden DIVE-IN 5D Hyaluronic Acid Serum for luminous bounce.
4. **Barrier Seal**: Lock moisture in with Round Lab 1025 Dokdo Lotion or SKIN1004 Centella Soothing Cream.
5. **Morning SPF50+**: Finish every morning with Beauty of Joseon Relief Sun for invisible UV protection.`,
    status: 'published',
    publishedAt: new Date('2026-11-24T10:00:00Z'),
    seo: {
      title: 'Seoul Glass Skin Blueprint 2026 | Castle of Princess',
      description: 'Build a 5-step Korean glass skin skincare routine for Bangladesh weather.',
      keywords: ['glass skin routine', 'korean skincare bangladesh', 'cosrx snail mucin'],
    },
  },
  {
    slug: 'korean-sunscreens-compared-rice-birch-centella',
    title: 'Korean Sunscreens Compared: Rice + Probiotics vs. Birch Juice SPF50+',
    excerpt:
      'Choosing the ideal zero-white-cast Korean SPF for oily, dry, or sensitive skin in sunny, humid Bangladesh weather.',
    category: 'Sun Care',
    tags: ['SPF50+', 'Beauty of Joseon', 'Round Lab', 'Sun Care'],
    coverImage: {
      url: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=1400&h=1100&fit=crop&auto=format',
      alt: 'Korean sunscreens compared',
    },
    contentMarkdown: `## What makes Korean SPF textures feel effortless

Modern Korean sunscreens rely on photostable next-generation UV filters paired with soothing botanical extracts. Instead of sitting like a heavy chalky layer, they absorb cleanly like a light moisturiser.

## Picking your match

- **Beauty of Joseon Relief Sun (Rice + Probiotics)**: Ideal for a velvety satin finish across normal, combination, and sensitive skin.
- **Round Lab Birch Juice Moisturizing Sun Cream**: Ideal if you love extra dewy hydration for dry or air-conditioned skin.`,
    status: 'published',
    publishedAt: new Date('2026-11-18T10:00:00Z'),
    seo: {
      title: 'Best Korean Sunscreens in Bangladesh Compared',
      description: 'Compare Beauty of Joseon Relief Sun and Round Lab Birch Juice Sun Cream.',
      keywords: ['korean sunscreen bangladesh', 'beauty of joseon relief sun', 'round lab birch juice'],
    },
  },
]

async function seed() {
  const env = loadEnv()
  const uri = env.MONGODB_URI
  if (!uri) {
    console.error('MONGODB_URI not found in .env.local')
    process.exit(1)
  }

  console.log('Connecting to MongoDB...')
  await mongoose.connect(uri, { bufferCommands: false, serverSelectionTimeoutMS: 10000 })
  const db = mongoose.connection.db
  console.log('Connected to MongoDB.')

  // 1. Seed StoreData (preserving existing favicon and any custom keys not listed here)
  const storeDataCol = db.collection('storedatas')
  const storeEntries = [
    { key: 'products', data: demoData.products },
    { key: 'categories', data: demoData.categories },
    { key: 'brands', data: demoData.brands },
    { key: 'coupons', data: demoData.coupons },
    { key: 'banners', data: demoData.banners },
    { key: 'reviews', data: demoData.reviews },
    { key: 'shipping_settings', data: demoData.shippingSettings },
    { key: 'store_settings', data: demoData.storeSettings },
    { key: 'brand_settings', data: demoData.brandSettings },
  ]

  const now = new Date()
  for (const entry of storeEntries) {
    await storeDataCol.updateOne(
      { key: entry.key },
      {
        $set: { key: entry.key, data: entry.data, updatedAt: now },
        $setOnInsert: { createdAt: now },
      },
      { upsert: true }
    )
    const count = Array.isArray(entry.data) ? `${entry.data.length} items` : 'object'
    console.log(`  [storedatas] upserted "${entry.key}" (${count})`)
  }

  // 2. Refresh CMS pages (home & brands) with aligned K-beauty products and brands
  const cmsCol = db.collection('cmspages')
  for (const page of buildCmsPages()) {
    await cmsCol.updateOne(
      { key: page.key },
      {
        $set: { key: page.key, title: page.title, sections: page.sections, updatedAt: now },
        $setOnInsert: { createdAt: now },
      },
      { upsert: true }
    )
    console.log(`  [cmspages] upserted "${page.key}" (${page.sections.length} sections)`)
  }

  // 3. Upsert published K-beauty blog posts
  const blogCol = db.collection('blogposts')
  for (const post of seedBlogPosts) {
    await blogCol.updateOne(
      { slug: post.slug },
      {
        $set: { ...post, updatedAt: now },
        $setOnInsert: { createdAt: now },
      },
      { upsert: true }
    )
    console.log(`  [blogposts] upserted "${post.slug}"`)
  }

  // 4. Upsert demo newsletter subscribers
  const newsletterCol = db.collection('newsletters')
  for (const sub of demoData.subscribers) {
    await newsletterCol.updateOne(
      { email: sub.email.toLowerCase() },
      {
        $set: {
          email: sub.email.toLowerCase(),
          subscribed: sub.status === 'subscribed',
          subscribedAt: new Date(sub.subscribedAt),
          updatedAt: now,
        },
        $setOnInsert: { createdAt: now },
      },
      { upsert: true }
    )
  }
  console.log(`  [newsletters] upserted ${demoData.subscribers.length} subscribers`)

  await mongoose.disconnect()
  console.log('Demo K-beauty data seeded successfully! (Existing users, orders, and favicon preserved.)')
}

seed().catch((err) => {
  console.error('Demo seeding failed:', err)
  process.exit(1)
})
