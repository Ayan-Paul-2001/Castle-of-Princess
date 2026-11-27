export type CmsPageSeed = {
  key: 'home' | 'brands' | 'about'
  title: string
  sections: Array<{
    id: string
    type: string
    enabled: boolean
    data: any
  }>
}

export const defaultCmsPages: Record<CmsPageSeed['key'], CmsPageSeed> = {
  home: {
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
          items: [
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
          ],
        },
      },
      {
        id: 'home_best_selling',
        type: 'home.bestSelling',
        enabled: true,
        data: {
          eyebrow: 'Best Selling',
          title: 'Best Selling Essentials',
          description: 'Shop the Korean icons customers repurchase for barrier comfort and glass-skin glow.',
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
          products: [
            {
              id: 'prod_2',
              productId: 'prod_2',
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
          ],
        },
      },
      {
        id: 'home_featured_products',
        type: 'home.featuredProducts',
        enabled: true,
        data: {
          eyebrow: 'Featured',
          title: 'Featured Products',
          description: 'A curated luxury edit of viral K-beauty serums, barrier creams, and gift kits.',
          ctaHref: '/products?featured=true',
          ctaLabel: 'Browse Featured',
          products: [
            {
              id: 'prod_8',
              productId: 'prod_8',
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
          ],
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
          items: [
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
          ],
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
          brands: [
            'COSRX',
            'Beauty of Joseon',
            'Anua',
            'Some By Mi',
            'Round Lab',
            'SKIN1004',
            'Laneige',
            'Innisfree',
            'Torriden',
          ],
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
  brands: {
    key: 'brands',
    title: 'Brands Page',
    sections: [
      {
        id: 'brands_hero',
        type: 'brands.hero',
        enabled: true,
        data: {
          badge: 'Brand Library',
          title:
            'Curated Korean beauty brands for a more elevated skincare ritual.',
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
  about: {
    key: 'about',
    title: 'About Page',
    sections: [
      {
        id: 'about_hero',
        type: 'about.hero',
        enabled: true,
        data: {
          badge: 'Our Story',
          title: 'Castle of Princess brings Korean skincare luxury to Bangladesh.',
          description:
            'We curate authentic Korean skincare and cosmetics with an editorial eye—so every routine feels elegant, premium, and effortless.',
          primaryHref: '/products',
          primaryLabel: 'Shop the collection',
          secondaryHref: '/brands',
          secondaryLabel: 'Explore brands',
          heroImage:
            'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400&h=1100&fit=crop&auto=format',
          heroImageAlt: 'Castle of Princess editorial skincare',
        },
      },
      {
        id: 'about_highlights',
        type: 'about.highlights',
        enabled: true,
        data: {
          items: [
            {
              title: 'Premium Curation',
              description:
                'We select Korean skincare icons for texture, results, and authentic sourcing.',
              icon: 'Sparkles',
            },
            {
              title: 'Bangladesh Ready',
              description:
                'Product edits tailored for humidity, glow routines, and everyday barrier comfort.',
              icon: 'ShieldCheck',
            },
            {
              title: 'Luxury Experience',
              description:
                'A glossy, high-end shopping journey designed for modern beauty lovers.',
              icon: 'Star',
            },
          ],
        },
      },
      {
        id: 'about_mission',
        type: 'about.mission',
        enabled: true,
        data: {
          title: 'Our Mission',
          paragraphs: [
            'Castle of Princess exists to make Korean skincare feel more premium, more accessible, and more trustworthy for customers in Bangladesh.',
            'From barrier-focused essentials to glow-first routines, we curate products with an editorial mindset so every step feels intentional.',
          ],
          image:
            'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1400&h=1200&fit=crop&auto=format',
          imageAlt: 'Skincare ritual flatlay',
        },
      },
      {
        id: 'about_pillars',
        type: 'about.pillars',
        enabled: true,
        data: {
          title: 'Core Pillars',
          items: [
            {
              title: 'Authenticity',
              description:
                'We focus on authentic products from recognized Korean skincare and beauty brands.',
            },
            {
              title: 'Elegance',
              description:
                'Every interface and routine is designed to feel glossy, calm, and luxurious.',
            },
            {
              title: 'Guidance',
              description:
                'We help customers discover the right products through concerns, brands, and editorial content.',
            },
          ],
        },
      },
      {
        id: 'about_cta',
        type: 'about.cta',
        enabled: true,
        data: {
          title: 'Ready to build your glow ritual?',
          description:
            'Browse the full collection or contact us for guidance on products and routines.',
          primaryHref: '/products',
          primaryLabel: 'Shop now',
          secondaryHref: '/contact',
          secondaryLabel: 'Contact us',
        },
      },
    ],
  },
}
