'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Crown, Gem, ShieldCheck, Sparkles, Star } from 'lucide-react'
import { useCmsPage } from '@/lib/cms/use-cms-page'
import CmsRichText from '@/components/cms/cms-rich-text'
import { stripCmsHtml } from '@/lib/cms/rich-text'

export default function AboutPage() {
  const { page } = useCmsPage('about')

  const hero = (page.sections.find((section) => section.type === 'about.hero')?.data ??
    {}) as any
  const highlightsSection = (page.sections.find((section) => section.type === 'about.highlights')
    ?.data ?? {}) as any
  const mission = (page.sections.find((section) => section.type === 'about.mission')?.data ??
    {}) as any
  const pillarsSection = (page.sections.find((section) => section.type === 'about.pillars')?.data ??
    {}) as any
  const cta = (page.sections.find((section) => section.type === 'about.cta')?.data ?? {}) as any

  const iconMap = {
    ShieldCheck,
    Gem,
    Sparkles,
    Star,
  } as const

  const highlights = (highlightsSection.items ?? []).map((item: any) => ({
    ...item,
    icon: iconMap[item.icon as keyof typeof iconMap] ?? Sparkles,
  }))

  const pillars = pillarsSection.items ?? []

  return (
    <div className="min-h-screen silk-overlay overflow-x-clip">
      {page.sections.map((section) => {
        if (!section.enabled) return null

        switch (section.type) {
          case 'about.hero':
            return (
              <section key={section.id} className="px-4 py-6 sm:py-14 lg:py-16">
                <div className="mx-auto max-w-7xl">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.16),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-[1px]"
                  >
                    <div className="grid gap-0 rounded-[calc(1rem-1px)] sm:rounded-[calc(2rem-1px)] bg-black/75 lg:grid-cols-[1.05fr_0.95fr]">
                      <div className="p-5 sm:p-9 md:p-11 lg:p-12">
                        <span className="luxury-pill px-3.5 py-1 text-[10px] sm:px-4 sm:py-1.5 sm:text-[11px] font-cinzel uppercase tracking-[0.26em] text-gold-light">
                          <Crown className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold" />
                          <CmsRichText content={hero.badge} as="span" />
                        </span>
                        <h1 className="mt-3 sm:mt-5 font-playfair text-2xl sm:text-4xl font-bold leading-tight text-pearl md:text-6xl">
                          <CmsRichText content={hero.title} as="span" />
                        </h1>
                        <CmsRichText
                          content={hero.description}
                          as="div"
                          className="mt-3 sm:mt-5 max-w-2xl font-lora text-xs sm:text-base leading-relaxed sm:leading-7 text-gray-300"
                        />
                        <div className="mt-5 sm:mt-7 flex flex-wrap gap-2.5 sm:gap-3.5">
                          <Link
                            href={hero.primaryHref || '/products'}
                            className="btn-luxury-sheen inline-flex h-9 sm:h-11 items-center gap-1.5 sm:gap-2 rounded-full bg-[linear-gradient(125deg,#c99c28_0%,#f6e4a0_45%,#d4af37_80%,#faeec4_100%)] px-4 sm:px-6 text-xs sm:text-sm font-semibold text-[#09080c] shadow-[0_8px_24px_-6px_rgba(212,175,55,0.45)] transition-all hover:opacity-95"
                          >
                            {hero.primaryLabel || 'Explore Shop'}
                            <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                          </Link>
                          <Link
                            href={hero.secondaryHref || '/brands'}
                            className="inline-flex h-9 sm:h-11 items-center rounded-full border border-white/15 bg-white/[0.04] px-4 sm:px-6 text-xs sm:text-sm text-pearl transition-colors hover:border-gold/40 hover:text-gold-light"
                          >
                            {hero.secondaryLabel || 'Explore Brands'}
                          </Link>
                        </div>
                      </div>

                      <div className="relative min-h-[210px] sm:min-h-[340px]">
                        <Image
                          src={hero.heroImage || '/categories/Cleanser.jpg'}
                          alt={hero.heroImageAlt || stripCmsHtml(hero.title) || 'About hero'}
                          fill
                          className="object-cover opacity-80"
                          sizes="(max-width: 1024px) 100vw, 40vw"
                          priority
                          onError={(e) => {
                            const target = e.currentTarget as HTMLImageElement
                            if (target && !target.src.includes('Cleanser.jpg')) {
                              target.src = '/categories/Cleanser.jpg'
                            }
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-7">
                          <div className="rounded-xl sm:rounded-[1.5rem] border border-white/10 bg-black/50 p-3.5 sm:p-5 backdrop-blur-xl">
                            <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-gold/80">
                              <CmsRichText content={hero.sideCardEyebrow} fallback="Luxury Beauty House" as="span" />
                            </p>
                            <p className="mt-1.5 sm:mt-2 font-playfair text-base sm:text-2xl text-white">
                              <CmsRichText
                                content={hero.sideCardTitle}
                                fallback="Curated K-beauty with a polished retail atmosphere."
                                as="span"
                              />
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>
            )
          case 'about.highlights':
            return (
              <section key={section.id} className="py-6 sm:py-14 px-4">
                <div className="max-w-7xl mx-auto grid gap-3.5 sm:gap-6 md:grid-cols-3">
                  {highlights.map((item: any, index: number) => {
                    const Icon = item.icon

                    return (
                      <motion.div
                        key={`${stripCmsHtml(item.title)}-${index}`}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: index * 0.06 }}
                        className="glass rounded-2xl sm:rounded-[1.75rem] p-4 sm:p-7"
                      >
                        <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gold/20 bg-gold/10 text-gold">
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                        <h2 className="mt-3 sm:mt-5 font-playfair text-lg sm:text-2xl text-white">
                          <CmsRichText content={item.title} as="span" />
                        </h2>
                        <CmsRichText
                          content={item.description}
                          as="div"
                          className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-gray-400"
                        />
                      </motion.div>
                    )
                  })}
                </div>
              </section>
            )
          case 'about.mission':
            return (
              <section key={section.id} className="px-4 py-6 sm:py-12">
                <div className="mx-auto max-w-7xl grid gap-5 sm:gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10"
                  >
                    <div className="relative aspect-[16/10] sm:aspect-[4/4.5]">
                      <Image
                        src={mission.image || '/categories/Cleanser.jpg'}
                        alt={mission.imageAlt || stripCmsHtml(mission.title) || 'Brand mission'}
                        fill
                        className="object-cover opacity-80"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        onError={(e) => {
                          const target = e.currentTarget as HTMLImageElement
                          if (target && !target.src.includes('Cleanser.jpg')) {
                            target.src = '/categories/Cleanser.jpg'
                          }
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.05 }}
                    className="rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 sm:p-8 md:p-10"
                  >
                    <span className="text-gold font-cormorant text-xs sm:text-base uppercase tracking-[0.26em]">
                      <CmsRichText content={mission.eyebrow} fallback="Brand Mission" as="span" />
                    </span>
                    <h2 className="mt-2 sm:mt-3 font-playfair text-2xl sm:text-4xl font-bold text-white md:text-5xl">
                      <CmsRichText content={mission.title} as="span" />
                    </h2>
                    {(mission.paragraphs ?? []).map((paragraph: string, index: number) => (
                      <CmsRichText
                        key={index}
                        content={paragraph}
                        as="div"
                        className={
                          index === 0
                            ? 'mt-3 sm:mt-5 text-xs sm:text-base leading-relaxed sm:leading-7 text-gray-300'
                            : 'mt-2.5 sm:mt-4 text-xs sm:text-sm text-gray-400 leading-relaxed sm:leading-7'
                        }
                      />
                    ))}
                  </motion.div>
                </div>
              </section>
            )
          case 'about.pillars':
            return (
              <section key={section.id} className="py-8 sm:py-16 px-4">
                <div className="max-w-7xl mx-auto">
                  <div className="mb-6 sm:mb-12 text-center">
                    <span className="text-gold font-cormorant text-xs sm:text-base uppercase tracking-[0.26em]">
                      <CmsRichText content={pillarsSection.eyebrow} fallback="Core Pillars" as="span" />
                    </span>
                    <h2 className="mt-1.5 sm:mt-3 font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-gradient-gold">
                      <CmsRichText content={pillarsSection.title} fallback="What defines the brand" as="span" />
                    </h2>
                  </div>

                  <div className="grid md:grid-cols-3 gap-3.5 sm:gap-6">
                    {pillars.map((value: any, i: number) => (
                      <motion.div
                        key={`${stripCmsHtml(value.title)}-${i}`}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="glass rounded-2xl sm:rounded-[1.75rem] p-4 sm:p-7 hover:glow-gold transition-all"
                      >
                        <h3 className="font-playfair text-lg sm:text-2xl font-bold text-white mb-2 sm:mb-3">
                          <CmsRichText content={value.title} as="span" />
                        </h3>
                        <CmsRichText
                          content={value.description}
                          as="div"
                          className="text-xs sm:text-sm leading-relaxed text-gray-400"
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              </section>
            )
          case 'about.cta':
            return (
              <section key={section.id} className="py-8 sm:py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="glass rounded-2xl sm:rounded-[2rem] p-5 sm:p-10 glow-gold"
                  >
                    <h2 className="font-playfair text-xl sm:text-3xl md:text-4xl font-bold text-gradient-gold mb-2.5 sm:mb-4">
                      <CmsRichText content={cta.title} as="span" />
                    </h2>
                    <CmsRichText
                      content={cta.description}
                      as="div"
                      className="text-gray-300 text-xs sm:text-base mb-5 sm:mb-7"
                    />
                    <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3.5">
                      <Link
                        href={cta.primaryHref || '/products'}
                        className="inline-flex h-9 sm:h-11 items-center gap-1.5 sm:gap-2 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold px-5 sm:px-7 text-xs sm:text-sm font-bold text-black transition-opacity hover:opacity-90"
                      >
                        {cta.primaryLabel || 'Shop Now'}
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </Link>
                      <Link
                        href={cta.secondaryHref || '/contact'}
                        className="inline-flex h-9 sm:h-11 items-center rounded-full border border-white/15 bg-white/[0.04] px-5 sm:px-7 text-xs sm:text-sm text-white transition-colors hover:border-gold/30 hover:text-gold"
                      >
                        {cta.secondaryLabel || 'Contact Us'}
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </section>
            )
          default:
            return null
        }
      })}
    </div>
  )
}
