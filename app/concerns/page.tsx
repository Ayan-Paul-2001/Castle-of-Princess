'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Droplets, Shield, Sparkles, SunMedium } from 'lucide-react'

const concerns = [
  {
    name: 'Acne Care',
    query: 'acne',
    description:
      'Target congestion, active breakouts, and post-acne texture with calming, clarifying skincare.',
    image:
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1200&h=1400&fit=crop&auto=format',
    ingredients: ['BHA', 'Niacinamide', 'Tea Tree'],
  },
  {
    name: 'Dry Skin',
    query: 'dry-skin',
    description:
      'Layer moisture-rich formulas that soften roughness, support the barrier, and bring skin back to comfort.',
    image:
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1200&h=1400&fit=crop&auto=format',
    ingredients: ['Ceramides', 'Hyaluronic Acid', 'Squalane'],
  },
  {
    name: 'Oily Skin',
    query: 'oily-skin',
    description:
      'Balance excess shine without stripping the skin using lightweight, refining Korean formulas.',
    image:
      'https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?w=1200&h=1400&fit=crop&auto=format',
    ingredients: ['Heartleaf', 'Centella', 'Green Tea'],
  },
  {
    name: 'Sensitive Skin',
    query: 'sensitive',
    description:
      'Choose gentle routines designed to calm visible redness, reduce irritation, and keep skin resilient.',
    image:
      'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=1200&h=1400&fit=crop&auto=format',
    ingredients: ['Panthenol', 'Mugwort', 'Madecassoside'],
  },
  {
    name: 'Glass Skin',
    query: 'glass-skin',
    description:
      'Build luminous, deeply hydrated skin with dewy layers that enhance glow and smoothness.',
    image:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1200&h=1400&fit=crop&auto=format',
    ingredients: ['Rice Extract', 'Snail Mucin', 'Propolis'],
  },
  {
    name: 'Dark Spots',
    query: 'dark-spots',
    description:
      'Brighten uneven tone and support a clearer-looking complexion with tone-correcting treatments.',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=1200&h=1400&fit=crop&auto=format',
    ingredients: ['Vitamin C', 'Tranexamic Acid', 'Arbutin'],
  },
]

const ritualSteps = [
  {
    title: 'Cleanse Softly',
    copy: 'Start with a low-pH cleanser that respects the skin barrier and removes buildup without tightness.',
    icon: Droplets,
  },
  {
    title: 'Treat Intentionally',
    copy: 'Layer one active or calming toner/serum based on your primary concern instead of overloading the skin.',
    icon: Sparkles,
  },
  {
    title: 'Seal and Protect',
    copy: 'Finish with moisture and daytime SPF to support recovery, glow, and long-term clarity.',
    icon: Shield,
  },
]

export default function ConcernsPage() {
  return (
    <div className="min-h-screen silk-overlay overflow-x-clip">
      <section className="px-4 py-6 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.14),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-[1px]"
          >
            <div className="grid gap-0 rounded-[calc(1rem-1px)] sm:rounded-[calc(2rem-1px)] bg-black/75 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-5 sm:p-9 md:p-11">
                <span className="luxury-pill px-3.5 py-1 text-[10px] sm:px-4 sm:py-1.5 sm:text-[11px] font-cinzel uppercase tracking-[0.26em] text-gold-light">
                  Skin Concern Edit
                </span>
                <h1 className="mt-3 sm:mt-5 font-playfair text-2xl sm:text-4xl font-bold leading-tight text-pearl md:text-6xl">
                  Shop your routine by what your skin needs most.
                </h1>
                <p className="mt-3 sm:mt-5 max-w-2xl font-lora text-xs sm:text-base leading-relaxed sm:leading-7 text-gray-300">
                  From acne and sensitivity to deep hydration and glow, explore curated product
                  paths built around real concerns and premium Korean formulas.
                </p>
                <div className="mt-5 sm:mt-7 flex flex-wrap gap-2.5 sm:gap-3.5">
                  <Link
                    href="/products"
                    className="btn-luxury-sheen inline-flex h-9 sm:h-11 items-center gap-1.5 sm:gap-2 rounded-full bg-[linear-gradient(125deg,#c99c28_0%,#f6e4a0_45%,#d4af37_80%,#faeec4_100%)] px-4 sm:px-6 text-xs sm:text-sm font-semibold text-[#09080c] shadow-[0_8px_24px_-6px_rgba(212,175,55,0.45)] transition-all hover:opacity-95"
                  >
                    Shop All Concerns
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Link>
                  <Link
                    href="/brands"
                    className="inline-flex h-9 sm:h-11 items-center rounded-full border border-white/15 bg-white/[0.04] px-4 sm:px-6 text-xs sm:text-sm text-pearl transition-colors hover:border-gold/40 hover:text-gold-light"
                  >
                    Browse Brands
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[200px] sm:min-h-[340px]">
                <Image
                  src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1400&h=1200&fit=crop&auto=format"
                  alt="Skincare routine editorial"
                  fill
                  className="object-cover opacity-75"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  onError={(e) => {
                    const target = e.currentTarget as HTMLImageElement
                    if (target && !target.src.includes('Cleanser.jpg')) {
                      target.src = '/categories/Cleanser.jpg'
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-7">
                  <div className="rounded-xl sm:rounded-[1.5rem] border border-white/10 bg-black/50 p-3.5 sm:p-5 backdrop-blur-xl">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-gold/80">Personalized Discovery</p>
                    <p className="mt-1.5 sm:mt-2 font-playfair text-base sm:text-2xl text-white">
                      Matching premium K-beauty formulas to your concern-first routine.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="px-4 py-6 sm:py-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 sm:mb-12 text-center">
            <span className="text-gold font-cormorant text-xs sm:text-base uppercase tracking-[0.26em]">
              Concern Paths
            </span>
            <h2 className="mt-1.5 sm:mt-3 font-playfair text-2xl sm:text-4xl font-bold text-gradient-gold md:text-5xl">
              Build a concern-led routine
            </h2>
          </div>

          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {concerns.map((concern, index) => (
              <motion.div
                key={concern.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/[0.03]"
              >
                <div className="relative aspect-[16/10] sm:aspect-[4/4]">
                  <Image
                    src={concern.image}
                    alt={concern.name}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                    onError={(e) => {
                      const target = e.currentTarget as HTMLImageElement
                      if (target && !target.src.includes('Cleanser.jpg')) {
                        target.src = '/categories/Cleanser.jpg'
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="font-playfair text-xl sm:text-2xl text-white">{concern.name}</h3>
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-gray-300">{concern.description}</p>

                  <div className="mt-3.5 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                    {concern.ingredients.map((ingredient) => (
                      <span
                        key={ingredient}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] sm:px-3.5 sm:py-1.5 sm:text-xs uppercase tracking-[0.16em] text-gray-300"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/products?concern=${encodeURIComponent(concern.query)}`}
                    className="mt-4 sm:mt-6 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-light"
                  >
                    Shop {concern.name}
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-8 sm:py-16">
        <div className="mx-auto max-w-7xl rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 sm:p-8 md:p-11">
          <div className="flex flex-col gap-3 sm:gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-[10px] sm:px-4 sm:py-1.5 sm:text-xs uppercase tracking-[0.24em] text-gold">
                <SunMedium className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                Routine Principles
              </span>
              <h2 className="mt-3 sm:mt-4 font-playfair text-2xl sm:text-4xl font-bold text-white md:text-5xl">
                A luxury approach to everyday skin health
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-light"
            >
              Read the blog
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </Link>
          </div>

          <div className="mt-6 sm:mt-9 grid gap-3.5 sm:gap-5 md:grid-cols-3">
            {ritualSteps.map((step, index) => {
              const Icon = step.icon

              return (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.06 }}
                  className="glass rounded-2xl sm:rounded-[1.75rem] p-4 sm:p-6"
                >
                  <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gold/20 bg-gold/10 text-gold">
                    <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <h3 className="mt-3 sm:mt-4 font-playfair text-lg sm:text-2xl text-white">{step.title}</h3>
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-gray-400">{step.copy}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
