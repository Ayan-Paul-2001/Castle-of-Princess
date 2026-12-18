'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, ArrowLeft, Pause, Play } from 'lucide-react'
import CmsRichText from '@/components/cms/cms-rich-text'
import type heroSlides from '@/lib/cms/hero-slides.json'
import { stripCmsHtml } from '@/lib/cms/rich-text'

const GoldDust = dynamic(() => import('./gold-dust'), { ssr: false })
type Slide = typeof heroSlides[number] & { accent?: string }

const artwork: Record<string, string> = {
  '/joseon.webp': 'Beauty of Joseon Dynasty Cream, Glow Serum and Relief Sun',
  '/serums.webp': 'Beauty of Joseon Revive and Glow Deep serum bottles',
  '/travel-kit.webp': 'Five miniature skincare products in the SKIN1004 Madagascar Centella Travel Kit',
}

export default function CollectionHero({ slides, autoSlideMs = 0 }: { slides: Slide[], autoSlideMs?: number }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [reduce, setReduce] = useState(true)
  const current = index < slides.length ? index : 0
  const slide = slides[current]
  const motion = !paused && !reduce

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduce(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!motion || !autoSlideMs || slides.length < 2) return
    const timer = window.setTimeout(() => setIndex((current + 1) % slides.length), Math.max(4000, autoSlideMs))
    return () => window.clearTimeout(timer)
  }, [motion, autoSlideMs, current, slides.length])

  return (
    <section className="collection-hero" aria-label="Featured collections" aria-roledescription="carousel"
      onFocus={() => { if (autoSlideMs) setPaused(true) }}>
      <div className="hero-art" key={slide.image}>
        <Image src={slide.image} alt={artwork[slide.image] ?? ''}
          fill sizes="(max-width: 760px) 100vw, 64vw" loading="eager" fetchPriority="high" />
      </div>
      {motion && <GoldDust />}
      <div className="shop-width hero-content">
        <div className="hero-copy" key={current} aria-live={autoSlideMs && motion ? 'off' : 'polite'}>
          <div className="hero-kicker">
            <span aria-hidden="true">✦</span>
            <CmsRichText content={slide.eyebrow} fallback="K-Beauty" />
          </div>
          <CmsRichText as="h1" content={slide.title} fallback="Castle of Princess" />
          <CmsRichText as="div" className="hero-description" content={slide.description} />
          {slide.accent && <CmsRichText as="div" className="hero-description" content={slide.accent} />}
          <div className="hero-actions">
            <Link href={slide.primaryHref || '/products'}>{stripCmsHtml(slide.primaryLabel) || 'Shop Collection'} <ArrowRight size={18} /></Link>
            {slide.secondaryHref && <Link href={slide.secondaryHref}>{stripCmsHtml(slide.secondaryLabel) || 'Explore'}</Link>}
          </div>
        </div>
        <div className="hero-controls">
          <div className="hero-pages">
            {slides.map((item, i) => (
              <button key={i} type="button" aria-current={i === current ? 'true' : undefined}
                aria-label={'Show slide ' + (i + 1) + ' ' + stripCmsHtml(item.title?.replace(/<br\s*\/?>/gi, ' '))}
                onClick={() => setIndex(i)} />
            ))}
            {!reduce && <button type="button" className="motion-control" onClick={() => setPaused(!paused)}
              aria-label={paused ? 'Play animation' : 'Pause animation'}>
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>}
          </div>
          {slides.length > 1 && <div className="hero-arrows">
            <button type="button" aria-label="Previous slide" onClick={() => setIndex((current + slides.length - 1) % slides.length)}><ArrowLeft /></button>
            <button type="button" aria-label="Next slide" onClick={() => setIndex((current + 1) % slides.length)}><ArrowRight /></button>
          </div>}
        </div>
      </div>
    </section>
  )
}
