export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  image: string
  category: string
  readTime: string
  publishedAt: string
  author: string
  href: string
  ctaLabel: string
  ctaHref: string
  keyPoints: string[]
  sections: {
    heading: string
    paragraphs: string[]
  }[]
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'seoul-glass-skin-blueprint-2026',
    title: 'Seoul Glass Skin Blueprint: The 5-Step K-Beauty Ritual for 2026',
    excerpt:
      'Master the modern Korean glass-skin routine with snail mucin, 5D hyaluronic acid, and zero-white-cast rice sunscreen tailored for Bangladesh.',
    image:
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400&h=1100&fit=crop&auto=format',
    category: 'Featured',
    readTime: '6 min read',
    publishedAt: 'November 24, 2026',
    author: 'Castle of Princess Editorial Team',
    href: '/blog/seoul-glass-skin-blueprint-2026',
    ctaLabel: 'Shop Royal Glass Skin Kit',
    ctaHref: '/products/royal-glass-skin-4-step-k-beauty-kit',
    keyPoints: [
      'Double cleansing at night removes SPF and urban dust without stripping natural lipids.',
      'Stack thin watery hydration layers—Heartleaf toner, Snail 96, or Torriden DIVE-IN—for bounce.',
      'Finish every morning with breathable SPF50+ PA++++ to preserve luminous tone.',
    ],
    sections: [
      {
        heading: 'Why modern K-beauty favors smart 5-step layering',
        paragraphs: [
          'Gone are the days of juggling twelve heavy creams at once. In 2026, Seoul dermatologists and K-beauty editors focus on five high-performing, barrier-respecting layers that let skin breathe even in warm, humid climates.',
          'Each step plays a deliberate role: gently clear buildup, flood the skin with humectants, treat one key concern, seal with lightweight ceramides, and shield from UV damage.',
        ],
      },
      {
        heading: 'Build cushiony hydration from water to seal',
        paragraphs: [
          'Start on slightly damp skin with Anua Heartleaf 77% Soothing Toner or Beauty of Joseon Ginseng Essence Water. Follow immediately with COSRX Advanced Snail 96 Mucin Power Essence or Torriden DIVE-IN Hyaluronic Acid Serum so moisture binds deep inside the surface layers.',
          'Seal your glow with Round Lab 1025 Dokdo Lotion or SKIN1004 Centella Soothing Cream—both deliver cloud-light comfort without grease.',
        ],
      },
      {
        heading: 'Protect your glow every single morning',
        paragraphs: [
          'Glass skin clarity disappears fast without daily UV defense. Korean sunscreens like Beauty of Joseon Relief Sun and Round Lab Birch Juice Sun Cream wear like luxe day creams with zero white cast.',
          'Consistency turns good formulas into unmistakable radiance within four to six weeks.',
        ],
      },
    ],
  },
  {
    slug: 'korean-sunscreens-compared-rice-birch-centella',
    title: 'Korean Sunscreens Compared: Rice + Probiotics vs. Birch Juice SPF50+',
    excerpt:
      'Choosing the ideal zero-white-cast Korean SPF for oily, dry, or sensitive skin in sunny, humid Bangladesh weather.',
    image:
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=1400&h=1100&fit=crop&auto=format',
    category: 'Sun Care',
    readTime: '5 min read',
    publishedAt: 'November 18, 2026',
    author: 'Castle of Princess Editorial Team',
    href: '/blog/korean-sunscreens-compared-rice-birch-centella',
    ctaLabel: 'Shop Sun Protection',
    ctaHref: '/products?category=sun-protection',
    keyPoints: [
      'Beauty of Joseon Relief Sun delivers a soft satin finish powered by 30% rice extract.',
      'Round Lab Birch Juice Sun Cream brings extra dewy moisture for dry or air-conditioned skin.',
      'Both offer SPF50+ PA++++ protection with next-generation photostable Korean UV filters.',
    ],
    sections: [
      {
        heading: 'What makes Korean SPF textures feel effortless',
        paragraphs: [
          'Modern Korean sunscreens rely on elegant chemical filters paired with soothing botanical extracts and humectants. The result is broad-spectrum UV protection that absorbs like a serum-lotion rather than sitting as a heavy chalky mask.',
          'Because they feel genuinely pleasant to apply, wearing the full two-finger amount—and reapplying outdoors—becomes second nature.',
        ],
      },
      {
        heading: 'Picking the right formula for your skin type',
        paragraphs: [
          'If you love a velvet-satin finish that doubles as a makeup primer, Beauty of Joseon Relief Sun: Rice + Probiotics is a universal crowd-pleaser across normal, combination, and sensitive skin.',
          'If your skin leans dry or spends hours in air-conditioned offices, Round Lab Birch Juice Moisturizing Sun Cream cushions skin with Inje birch sap and hyaluronic acid all day long.',
        ],
      },
    ],
  },
  {
    slug: 'korean-skincare-routine',
    title: 'How to Build a Korean Skincare Routine for Bangladesh Weather',
    excerpt:
      'A balanced routine for humidity, heat, and barrier care using lightweight layers that still feel luxurious.',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1400&h=1100&fit=crop&auto=format',
    category: 'Routine Guide',
    readTime: '6 min read',
    publishedAt: 'November 10, 2026',
    author: 'Castle of Princess Editorial Team',
    href: '/blog/korean-skincare-routine',
    ctaLabel: 'Shop routine essentials',
    ctaHref: '/products?sort=featured',
    keyPoints: [
      'Choose breathable layers for humid weather instead of heavy cream stacking.',
      'Protect the barrier with gentle cleansing and steady hydration.',
      'Use sunscreen daily to preserve glow, tone, and long-term skin clarity.',
    ],
    sections: [
      {
        heading: 'Start with climate-aware cleansing',
        paragraphs: [
          'Bangladesh weather often means heat, humidity, dust, and longer hours outdoors. That makes the first step of a Korean skincare routine especially important. You want a cleanser that removes sweat, sunscreen, and buildup without leaving the skin overly tight.',
          'A low-pH cleanser like COSRX Low pH Good Morning Cleanser or Round Lab Dokdo Cleanser keeps the routine elegant and effective while avoiding that stripped feeling.',
        ],
      },
      {
        heading: 'Layer hydration without making skin heavy',
        paragraphs: [
          'The best K-beauty routines for this climate rely on fluid layers rather than thick texture overload. A lightweight toner, followed by a treatment essence or serum, gives skin hydration while still feeling breathable.',
          'If the skin is combination or oily, one serum and one gel-cream moisturiser like SKIN1004 Centella Soothing Cream is usually enough.',
        ],
      },
      {
        heading: 'Keep actives strategic and elegant',
        paragraphs: [
          'A premium routine is not about adding the most steps. It is about choosing the fewest steps that work together. Acne-prone skin thrives with BHA and Heartleaf, while dark spots respond beautifully to 10% Niacinamide + 4% TXA.',
          'Keep the routine calm, consistent, and visually refined. Your results usually improve more from regularity than from aggressive product rotation.',
        ],
      },
    ],
  },
  {
    slug: 'glass-skin-guide',
    title: 'The Modern Glass Skin Guide: Glow Without Grease',
    excerpt:
      'Discover the textures, formulas, and layering rhythm behind dewy, luminous skin that still feels refined.',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&h=1100&fit=crop&auto=format',
    category: 'Glow',
    readTime: '5 min read',
    publishedAt: 'October 28, 2026',
    author: 'Castle of Princess Editorial Team',
    href: '/blog/glass-skin-guide',
    ctaLabel: 'Shop glass skin edit',
    ctaHref: '/products?concern=glass-skin',
    keyPoints: [
      'Glass skin comes from hydration, smoothness, and consistent barrier care.',
      'Glow looks most luxurious when the skin stays clear and balanced, not greasy.',
      'Snail mucin, rice extract, and propolis are strong foundations for this routine.',
    ],
    sections: [
      {
        heading: 'Glass skin starts with smooth texture',
        paragraphs: [
          'The most recognizable part of glass skin is light reflection. That reflection only happens when skin texture looks even, hydrated, and calm. Before chasing shine, focus on reducing roughness, dehydration, and irritation.',
          'Gentle exfoliation once or twice a week can help, but the real transformation usually comes from repeated hydration and barrier repair over time.',
        ],
      },
      {
        heading: 'Use formulas that build clarity and bounce',
        paragraphs: [
          'Toners and essences with rice, snail mucin, panthenol, or hyaluronic acid are ideal because they bring both water content and a cushioned finish to the skin. These formulas help create the soft, luminous look associated with modern glow routines.',
          'A serum like Beauty of Joseon Glow Serum (Propolis + Niacinamide) can then add focus for extra brightness and bounce.',
        ],
      },
    ],
  },
  {
    slug: 'acne-treatment',
    title: 'Acne-Friendly K-Beauty Ingredients That Actually Make Sense',
    excerpt:
      'A premium, beginner-friendly breakdown of calming exfoliants, pore care, and hydration for breakout-prone skin.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1400&h=1100&fit=crop&auto=format',
    category: 'Acne Care',
    readTime: '7 min read',
    publishedAt: 'October 14, 2026',
    author: 'Castle of Princess Editorial Team',
    href: '/blog/acne-treatment',
    ctaLabel: 'Shop acne care',
    ctaHref: '/products?concern=acne',
    keyPoints: [
      'BHA helps with congestion, but hydration keeps acne routines sustainable.',
      'Soothing ingredients like Heartleaf and Centella matter just as much as treatment actives.',
      'Consistent, moderate skincare usually outperforms harsh routines.',
    ],
    sections: [
      {
        heading: 'Treat breakouts without punishing the skin',
        paragraphs: [
          'Many acne routines fail because they become too aggressive too quickly. Over-cleansing, over-exfoliating, or combining too many actives can leave the skin reactive, dehydrated, and more inflamed.',
          'K-beauty routines work so well because clarifying ingredients are paired with comforting botanical extracts.',
        ],
      },
      {
        heading: 'Look for actives with a clear role',
        paragraphs: [
          'Some By Mi AHA BHA PHA Miracle Toner helps unclog pores and smooth congestion. Anua Heartleaf 77% Toner and SKIN1004 Centella Ampoule calm visible redness so your routine stays wearable every day.',
          'Once active breakouts calm down, Anua Niacinamide 10% + TXA 4% Serum helps fade lingering post-acne marks cleanly.',
        ],
      },
    ],
  },
  {
    slug: 'brand-review',
    title: 'Best Korean Skincare Brands to Start With in 2026',
    excerpt:
      'An insider guide to COSRX, Beauty of Joseon, Anua, Some By Mi, Round Lab, SKIN1004, Laneige, Innisfree & Torriden.',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1400&h=1100&fit=crop&auto=format',
    category: 'Brand Review',
    readTime: '5 min read',
    publishedAt: 'October 2, 2026',
    author: 'Castle of Princess Editorial Team',
    href: '/blog/brand-review',
    ctaLabel: 'Browse brand collections',
    ctaHref: '/brands',
    keyPoints: [
      'Each Korean brand specializes in a distinct hero ingredient philosophy.',
      'Start with your primary skin concern rather than chasing viral hype alone.',
      'Mix and match gentle staples across brands for a bespoke luxury routine.',
    ],
    sections: [
      {
        heading: 'What each iconic K-beauty house does best',
        paragraphs: [
          'COSRX excels at barrier repair and dependable daily staples like Snail 96 Essence. Beauty of Joseon blends traditional Hanbang botanicals like rice, ginseng, and propolis into silk-smooth modern textures.',
          'Anua and SKIN1004 are unmatched for soothing sensitive or breakout-prone skin with Heartleaf and pure Madagascar Centella. Round Lab and Torriden lead Seoul hydration charts with deep-sea minerals and 5D Hyaluronic Acid, while Laneige turns night routines into indulgent lip and sleeping mask rituals.',
        ],
      },
    ],
  },
]

export function getBlogPostBySlug(slug: string) {
  return blogPosts.find((post) => post.slug === slug)
}
