'use client'

import { useEffect, useState } from 'react'
import { getMockProducts } from '@/lib/products-store'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, ShieldCheck, Star } from 'lucide-react'
import { useCmsPage } from '@/lib/cms/use-cms-page'
import CmsRichText from '@/components/cms/cms-rich-text'
import { stripCmsHtml } from '@/lib/cms/rich-text'

export default function BrandsPage() {
  const { page } = useCmsPage('brands')

  const hero = (page.sections.find((section) => section.type === 'brands.hero')?.data ??
    {}) as any
  const promisesSection = (page.sections.find((section) => section.type === 'brands.promises')
    ?.data ?? {}) as any
  const brandGrid = (page.sections.find((section) => section.type === 'brands.grid')?.data ??
    {}) as any

  const iconMap = {
    ShieldCheck,
    Sparkles,
    Star,
  } as const

  const promises = (promisesSection.items ?? []).map((item: any) => ({
    ...item,
    icon: iconMap[item.icon as keyof typeof iconMap] ?? Star,
  }))

  const [catalog, setCatalog] = useState<ReturnType<typeof getMockProducts>>([])
  useEffect(() => {
    const refresh = () => setCatalog(getMockProducts())
    refresh()
    window.addEventListener('cop:syncComplete', refresh)
    return () => window.removeEventListener('cop:syncComplete', refresh)
  }, [])

  const curated = brandGrid.items ?? []
  const additional = Array.from(new Set(catalog.map((p) => p.brand).filter(Boolean)))
    .filter((name) => !curated.some((item: { name: string }) => item.name === name))
    .map((name) => {
      const products = catalog.filter((p) => p.brand === name)
      return {
        name,
        image: products[0].image,
        tagline: products[0].name.replace(name, '').trim(),
        description: products[0].shortDescription,
        specialties: Array.from(new Set(products.map((p) => p.category.replaceAll('-', ' ')))),
      }
    })
  const brands = [...curated, ...additional]

  return (
    <div className="store-home min-h-screen overflow-x-clip">
      {page.sections.map((section) => {
        if (!section.enabled) return null

        switch (section.type) {
          case 'brands.hero':
            return (
              <section key={section.id} className="px-4 py-6 sm:py-14 lg:py-16">
                <div className="mx-auto grid max-w-7xl gap-5 sm:gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="rounded-2xl sm:rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-[1px]"
                  >
                    <div className="rounded-[calc(1rem-1px)] sm:rounded-[calc(2rem-1px)] bg-[#08080c]/85 p-5 sm:p-8 backdrop-blur-2xl md:p-11">
                      <span className="luxury-pill px-3.5 py-1 text-[10px] sm:px-4 sm:py-1.5 sm:text-[11px] font-cinzel uppercase tracking-[0.26em] text-gold-light">
                        <CmsRichText content={hero.badge} as="span" />
                      </span>
                      <h1 className="mt-3 sm:mt-5 max-w-3xl font-cormorant text-4xl sm:text-5xl font-medium leading-tight text-pearl md:text-6xl">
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
                          {hero.primaryLabel || 'Shop Brands'}
                          <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        </Link>
                        <Link
                          href={hero.secondaryHref || '/concerns'}
                          className="inline-flex h-9 sm:h-11 items-center rounded-full border border-white/15 bg-white/[0.04] px-4 sm:px-6 text-xs sm:text-sm text-pearl transition-colors hover:border-gold/40 hover:text-gold-light"
                        >
                          {hero.secondaryLabel || 'Explore Concerns'}
                        </Link>
                      </div>
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.06 }}
                    className="relative overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-black/60"
                  >
                    <div className="relative aspect-[16/10] sm:aspect-[4/5]">
                      <Image
                        src={hero.heroImage || '/categories/Cleanser.jpg'}
                        alt={hero.heroImageAlt || stripCmsHtml(hero.title) || 'Brands hero'}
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
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-7">
                      <div className="rounded-xl sm:rounded-[1.5rem] border border-white/10 bg-black/50 p-3.5 sm:p-5 backdrop-blur-xl">
                        <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-gold/80">
                          <CmsRichText content={hero.sideCardEyebrow} as="span" />
                        </p>
                        <p className="mt-1.5 sm:mt-2 font-playfair text-base sm:text-2xl text-white">
                          <CmsRichText content={hero.sideCardTitle} as="span" />
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </section>
            )
          case 'brands.promises':
            return (
              <section key={section.id} className="px-4 py-5 sm:py-10">
                <div className="mx-auto grid max-w-7xl gap-3 sm:gap-5 md:grid-cols-3">
                  {promises.map((item: any, index: number) => {
                    const Icon = item.icon

                    return (
                      <motion.div
                        key={`${stripCmsHtml(item.title)}-${index}`}
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: 0.4, delay: index * 0.06 }}
                        className="glass rounded-2xl sm:rounded-[1.75rem] p-4 sm:p-6"
                      >
                        <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gold/20 bg-gold/10 text-gold">
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                        <h2 className="mt-3 sm:mt-4 font-playfair text-lg sm:text-2xl text-white">
                          <CmsRichText content={item.title} as="span" />
                        </h2>
                        <CmsRichText
                          content={item.description}
                          as="div"
                          className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm leading-relaxed text-gray-400"
                        />
                      </motion.div>
                    )
                  })}
                </div>
              </section>
            )
          case 'brands.grid':
            return (
              <section key={section.id} className="px-4 py-8 sm:py-16">
                <div className="mx-auto max-w-7xl">
                  <div className="mb-6 sm:mb-12 text-center">
                    <span className="text-gold font-cormorant text-xs sm:text-base uppercase tracking-[0.26em]">
                      <CmsRichText content={brandGrid.eyebrow} as="span" />
                    </span>
                    <h2 className="mt-1.5 sm:mt-3 font-playfair text-2xl sm:text-4xl font-bold text-gradient-gold md:text-5xl">
                      <CmsRichText content={brandGrid.title} as="span" />
                    </h2>
                    <CmsRichText
                      content={brandGrid.description}
                      as="div"
                      className="mx-auto mt-2 sm:mt-3 max-w-3xl text-xs sm:text-base text-gray-400"
                    />
                  </div>

                  <div className="grid gap-4 sm:gap-6 lg:grid-cols-2">
                    {brands.map((brand: any, index: number) => (
                      <motion.div
                        key={`${brand.name}-${index}`}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.4, delay: index * 0.05 }}
                        className="overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/[0.03] p-[1px]"
                      >
                        <div className="grid h-full gap-0 rounded-[calc(1rem-1px)] sm:rounded-[calc(2rem-1px)] bg-black/70 md:grid-cols-[0.95fr_1.05fr]">
                          <div className="relative min-h-[175px] sm:min-h-[280px]">
                            <Image
                              src={brand.image || '/categories/Cleanser.jpg'}
                              alt={brand.name}
                              fill
                              className="object-cover"
                              sizes="(max-width: 768px) 100vw, 30vw"
                              onError={(e) => {
                                const target = e.currentTarget as HTMLImageElement
                                if (target && !target.src.includes('Cleanser.jpg')) {
                                  target.src = '/categories/Cleanser.jpg'
                                }
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                          </div>

                          <div className="flex h-full flex-col p-4 sm:p-6 md:p-7">
                            <p className="text-[11px] sm:text-xs uppercase tracking-[0.26em] text-gold/75">{brand.name}</p>
                            <h3 className="mt-2 sm:mt-3 font-playfair text-lg sm:text-2xl text-white">
                              <CmsRichText content={brand.tagline} as="span" />
                            </h3>
                            <CmsRichText
                              content={brand.description}
                              as="div"
                              className="mt-2 sm:mt-3 text-xs sm:text-sm leading-relaxed text-gray-300"
                            />

                            <div className="mt-3.5 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2">
                              {(brand.specialties ?? []).map((specialty: string) => (
                                <span
                                  key={specialty}
                                  className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10px] sm:px-3.5 sm:py-1.5 sm:text-xs uppercase tracking-[0.16em] text-gray-300"
                                >
                                  {specialty}
                                </span>
                              ))}
                            </div>

                            <div className="mt-auto pt-4 sm:pt-6">
                              <Link
                                href={`/products?brand=${encodeURIComponent(brand.name)}`}
                                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-light"
                              >
                                Shop {brand.name}
                                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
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
