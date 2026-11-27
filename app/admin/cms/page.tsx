'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, FileText, Sparkles } from 'lucide-react'
import AdminPageHeader from '@/components/admin/admin-page-header'
import AdminPanel from '@/components/admin/admin-panel'

const cmsPages = [
  {
    key: 'home',
    title: 'Home Page',
    liveHref: '/',
    sectionsLabel: 'Hero, Categories, Best Selling, Featured, Gallery, Brands, Concerns, Reviews & Newsletter',
    description:
      'Customize hero slides, reorder or toggle homepage blocks, upload visuals, and style headings with rich typography.',
  },
  {
    key: 'brands',
    title: 'Brands Page',
    liveHref: '/brands',
    sectionsLabel: 'Hero Banner, Brand Promises & Curated Brand Grid',
    description:
      'Edit brand storytelling, highlight specialties, upload editorial imagery, and customize copy formatting.',
  },
  {
    key: 'about',
    title: 'About Page',
    liveHref: '/about',
    sectionsLabel: 'Story Hero, Highlights, Brand Mission, Core Pillars & CTA',
    description:
      'Shape the Castle of Princess story with custom fonts, bold/italic accents, highlighters, and imagery.',
  },
]

export default function AdminCmsIndexPage() {
  return (
    <div>
      <AdminPageHeader
        eyebrow="CMS Studio"
        title="Site Content Manager"
        description="Edit storefront sections, toggle visibility, reorder layouts, and style text with custom fonts, bold, italic, underline, highlighters, and colors."
      />

      <div className="mb-5 flex flex-wrap items-center gap-2 rounded-2xl border border-gold/20 bg-gold/[0.06] px-4 py-3 text-xs text-gray-200 sm:text-sm">
        <Sparkles className="h-4 w-4 shrink-0 text-gold" />
        <span>
          <strong className="text-gold">Rich Text Enabled:</strong> Select any heading or description inside a page editor to apply custom fonts, bold, italic, underline, highlighters, and accent colors.
        </span>
      </div>

      <AdminPanel title="Editable Pages" description="Choose a page to edit and publish directly to the live storefront.">
        <div className="grid gap-4 md:grid-cols-3 sm:gap-5">
          {cmsPages.map((page, index) => (
            <motion.div
              key={page.key}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-6 transition-colors hover:border-gold/30"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                  <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
                </div>
                <div className="flex items-center gap-2">
                  <Link
                    href={page.liveHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-gray-300 transition-colors hover:border-gold/30 hover:text-gold"
                    title={`View live ${page.title}`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href={`/admin/cms/${page.key}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold px-3.5 py-1.5 text-xs font-semibold text-black transition-opacity hover:opacity-90"
                  >
                    Edit
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
              <h2 className="mt-4 font-playfair text-xl sm:text-2xl font-semibold text-white">
                {page.title}
              </h2>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-gray-400">
                {page.description}
              </p>
              <p className="mt-auto pt-4 text-[11px] uppercase tracking-[0.16em] text-gold/75">
                {page.sectionsLabel}
              </p>
            </motion.div>
          ))}
        </div>
      </AdminPanel>
    </div>
  )
}
