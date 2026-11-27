'use client'

import { use, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import toast from 'react-hot-toast'
import {
  ArrowLeft,
  ArrowDown,
  ArrowUp,
  ChevronDown,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Upload,
} from 'lucide-react'
import AdminPageHeader from '@/components/admin/admin-page-header'
import AdminPanel from '@/components/admin/admin-panel'
import CmsRichTextEditor from '@/components/admin/cms-rich-text-editor'
import { Button } from '@/components/ui/button'
import { defaultCmsPages, type CmsPageSeed } from '@/lib/cms/default-pages'
import { stripCmsHtml } from '@/lib/cms/rich-text'
import { writeCmsLocalCache } from '@/lib/cms/use-cms-page'

type CmsSectionDraft = {
  id: string
  type: string
  enabled: boolean
  data: any
}

type CmsPageDraft = {
  key: 'home' | 'brands' | 'about'
  title: string
  sections: CmsSectionDraft[]
}

const SECTION_LABELS: Record<string, string> = {
  'home.hero': 'Hero Banner Slider',
  'home.categories': 'Shop By Category',
  'home.bestSelling': 'Best Selling Essentials',
  'home.bestsellers': 'Best Selling Essentials',
  'home.featuredProducts': 'Featured Products',
  'home.allProductsMini': 'Curated Mini Highlights',
  'home.gallery': 'Luxury Beauty Gallery',
  'home.brands': 'Featured Brands',
  'home.concerns': 'Shop By Skin Concern',
  'home.reviews': 'Customer Reviews',
  'home.newsletter': 'Newsletter Signup',
  'brands.hero': 'Brands Page Hero',
  'brands.promises': 'Brand Promises',
  'brands.grid': 'Curated Brand Grid',
  'about.hero': 'About Page Hero',
  'about.highlights': 'Brand Highlights',
  'about.mission': 'Brand Mission',
  'about.pillars': 'Core Pillars',
  'about.cta': 'Bottom Call-to-Action',
}

const PAGE_SECTION_OPTIONS: Record<CmsPageDraft['key'], string[]> = {
  home: [
    'home.hero',
    'home.categories',
    'home.bestSelling',
    'home.featuredProducts',
    'home.allProductsMini',
    'home.gallery',
    'home.brands',
    'home.concerns',
    'home.reviews',
    'home.newsletter',
  ],
  brands: ['brands.hero', 'brands.promises', 'brands.grid'],
  about: ['about.hero', 'about.highlights', 'about.mission', 'about.pillars', 'about.cta'],
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

const parseJsonSafe = (value: string) => {
  try {
    return JSON.parse(value || '{}')
  } catch {
    return null
  }
}

const ensureArray = <T,>(value: unknown, fallback: T[] = []): T[] => {
  if (!Array.isArray(value)) return fallback
  return value as T[]
}

const splitCsv = (value: string) =>
  value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)

function getDefaultSectionData(pageKey: CmsPageDraft['key'], type: string) {
  const template = defaultCmsPages[pageKey]?.sections.find((s) => s.type === type)
  if (template) {
    return JSON.parse(JSON.stringify(template.data))
  }
  return {}
}

export default function AdminCmsEditorPage({
  params,
}: {
  params: Promise<{ key: 'home' | 'brands' | 'about' }>
}) {
  const { key: resolvedKey } = use(params)
  const pageKey: 'home' | 'brands' | 'about' =
    resolvedKey === 'brands' || resolvedKey === 'about' ? resolvedKey : 'home'

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [dirty, setDirty] = useState(false)
  const [page, setPage] = useState<CmsPageDraft | null>(null)
  const [dataText, setDataText] = useState<Record<string, string>>({})
  const [newSectionType, setNewSectionType] = useState(
    () => PAGE_SECTION_OPTIONS[pageKey]?.[0] || ''
  )
  const [lastUploadUrl, setLastUploadUrl] = useState<string | null>(null)
  const [showAdvanced, setShowAdvanced] = useState<Record<string, boolean>>({})
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({})
  const fileInputRef = useRef<HTMLInputElement>(null)
  const pendingImageApplyRef = useRef<((url: string) => void) | null>(null)

  const title = useMemo(() => {
    if (pageKey === 'home') return 'Home Page CMS'
    if (pageKey === 'brands') return 'Brands Page CMS'
    return 'About Page CMS'
  }, [pageKey])

  const liveHref = useMemo(() => {
    if (pageKey === 'home') return '/'
    if (pageKey === 'brands') return '/brands'
    return '/about'
  }, [pageKey])

  useEffect(() => {
    setNewSectionType(PAGE_SECTION_OPTIONS[pageKey]?.[0] || '')
  }, [pageKey])

  useEffect(() => {
    let ignore = false

    async function load() {
      try {
        setLoading(true)
        const response = await fetch(`/api/admin/cms/${pageKey}`, {
          cache: 'no-store',
        })
        if (!response.ok) {
          throw new Error('Failed to load CMS page')
        }
        const json = (await response.json()) as CmsPageDraft
        if (ignore) return
        setPage(json)
        setDirty(false)
        setDataText(
          (json.sections ?? []).reduce((accumulator, section) => {
            accumulator[section.id] = JSON.stringify(section.data ?? {}, null, 2)
            return accumulator
          }, {} as Record<string, string>)
        )
        const firstId = json.sections?.[0]?.id
        setExpandedSections(firstId ? { [firstId]: true } : {})
      } catch {
        toast.error('Failed to load CMS content from server; loaded defaults.')
        const fallback = JSON.parse(JSON.stringify(defaultCmsPages[pageKey])) as CmsPageDraft
        if (!ignore) {
          setPage(fallback)
          setDataText(
            fallback.sections.reduce((acc, s) => {
              acc[s.id] = JSON.stringify(s.data ?? {}, null, 2)
              return acc
            }, {} as Record<string, string>)
          )
          const firstId = fallback.sections?.[0]?.id
          setExpandedSections(firstId ? { [firstId]: true } : {})
        }
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    load()
    return () => {
      ignore = true
    }
  }, [pageKey])

  const toggleExpand = (id: string) => {
    setExpandedSections((current) => ({ ...current, [id]: !current[id] }))
  }

  const expandAll = (expand: boolean) => {
    if (!page) return
    const next: Record<string, boolean> = {}
    page.sections.forEach((s) => {
      next[s.id] = expand
    })
    setExpandedSections(next)
  }

  const moveSection = (id: string, direction: 'up' | 'down') => {
    setPage((current) => {
      if (!current) return current
      const index = current.sections.findIndex((section) => section.id === id)
      if (index < 0) return current
      const nextIndex = direction === 'up' ? index - 1 : index + 1
      if (nextIndex < 0 || nextIndex >= current.sections.length) return current
      const nextSections = [...current.sections]
      const [removed] = nextSections.splice(index, 1)
      nextSections.splice(nextIndex, 0, removed)
      return { ...current, sections: nextSections }
    })
    setDirty(true)
  }

  const removeSection = (id: string) => {
    setPage((current) => {
      if (!current) return current
      return { ...current, sections: current.sections.filter((section) => section.id !== id) }
    })
    setDataText((current) => {
      const { [id]: _, ...rest } = current
      return rest
    })
    setDirty(true)
  }

  const toggleSection = (id: string) => {
    setPage((current) => {
      if (!current) return current
      return {
        ...current,
        sections: current.sections.map((section) =>
          section.id === id ? { ...section, enabled: !section.enabled } : section
        ),
      }
    })
    setDirty(true)
  }

  const addSection = () => {
    if (!page) return
    const type = newSectionType.trim()
    if (!type) {
      toast.error('Select a section type first')
      return
    }

    const id = `${pageKey}_${slugify(type)}_${Date.now().toString(36)}`
    const starterData = getDefaultSectionData(pageKey, type)
    const nextSection: CmsSectionDraft = { id, type, enabled: true, data: starterData }

    setPage({ ...page, sections: [...page.sections, nextSection] })
    setDataText((current) => ({ ...current, [id]: JSON.stringify(starterData, null, 2) }))
    setExpandedSections((current) => ({ ...current, [id]: true }))
    setDirty(true)
    toast.success(`Added ${SECTION_LABELS[type] || type}`)
  }

  const handleResetToDefaults = () => {
    const confirmed = window.confirm(
      `Reset "${title}" to the default Castle of Princess template? Click "Save Changes" afterward to publish.`
    )
    if (!confirmed) return
    const seed = JSON.parse(JSON.stringify(defaultCmsPages[pageKey])) as CmsPageDraft
    setPage(seed)
    setDataText(
      seed.sections.reduce((acc, s) => {
        acc[s.id] = JSON.stringify(s.data ?? {}, null, 2)
        return acc
      }, {} as Record<string, string>)
    )
    const firstId = seed.sections?.[0]?.id
    setExpandedSections(firstId ? { [firstId]: true } : {})
    setDirty(true)
    toast.success('Reset to default template — click Save Changes to publish')
  }

  const handleSave = async () => {
    if (!page) return
    setSaving(true)
    try {
      const nextSections = page.sections.map((section) => {
        const text = dataText[section.id] ?? '{}'
        const parsed = parseJsonSafe(text)
        if (!parsed) {
          throw new Error(`Invalid JSON in section: ${SECTION_LABELS[section.type] || section.type}`)
        }
        return { ...section, data: parsed }
      })

      const response = await fetch(`/api/admin/cms/${page.key}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: page.title, sections: nextSections }),
      })

      if (!response.ok) {
        const err = await response.json().catch(() => ({}))
        throw new Error(err.error || 'Save failed')
      }

      const json = (await response.json()) as CmsPageDraft
      setPage(json)
      setDataText(
        (json.sections ?? []).reduce((accumulator, section) => {
          accumulator[section.id] = JSON.stringify(section.data ?? {}, null, 2)
          return accumulator
        }, {} as Record<string, string>)
      )
      writeCmsLocalCache(json.key as CmsPageSeed['key'], json as CmsPageSeed)
      setDirty(false)
      toast.success('CMS changes published to storefront!')
    } catch (error: any) {
      toast.error(error?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const uploadFile = async (file: File) => {
    const formData = new FormData()
    formData.append('file', file)
    formData.append('folder', `castle-of-princess/cms/${pageKey}`)

    const response = await fetch('/api/admin/upload', {
      method: 'POST',
      body: formData,
    })

    if (!response.ok) {
      throw new Error('Upload failed')
    }

    const json = await response.json()
    const url = json?.url as string | undefined
    if (!url) {
      throw new Error('Upload failed')
    }
    return url
  }

  const startUpload = (onUrl?: (url: string) => void) => {
    pendingImageApplyRef.current = onUrl ?? null
    fileInputRef.current?.click()
  }

  const getSectionData = (sectionId: string) => {
    const parsed = parseJsonSafe(dataText[sectionId] ?? '{}')
    return parsed ?? {}
  }

  const setSectionData = (sectionId: string, nextData: any) => {
    setDirty(true)
    setDataText((current) => ({
      ...current,
      [sectionId]: JSON.stringify(nextData ?? {}, null, 2),
    }))
  }

  const updateSectionData = (sectionId: string, updater: (current: any) => any) => {
    const currentData = getSectionData(sectionId)
    const next = updater(currentData)
    setSectionData(sectionId, next)
  }

  // Plain technical input (links, slugs, emojis, CSS spans)
  const renderPlainField = (
    sectionId: string,
    label: string,
    value: string,
    onChange: (next: string) => void,
    placeholder?: string
  ) => (
    <div>
      <label className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">
        {label}
      </label>
      <input
        name={`${sectionId}_${slugify(label)}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-gold"
      />
    </div>
  )

  // Rich-text customizable heading / inline text field
  const renderRichTextField = (
    label: string,
    value: string,
    onChange: (next: string) => void,
    placeholder?: string
  ) => (
    <CmsRichTextEditor
      label={label}
      value={value}
      onChange={onChange}
      multiline={false}
      placeholder={placeholder}
    />
  )

  // Rich-text customizable paragraph / description field
  const renderRichTextareaField = (
    label: string,
    value: string,
    onChange: (next: string) => void,
    rows: number = 3,
    placeholder?: string
  ) => (
    <CmsRichTextEditor
      label={label}
      value={value}
      onChange={onChange}
      multiline
      rows={rows}
      placeholder={placeholder}
    />
  )

  const renderNumberField = (
    sectionId: string,
    label: string,
    value: number,
    onChange: (next: number) => void,
    options?: { min?: number; step?: number; placeholder?: string }
  ) => (
    <div>
      <label className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">
        {label}
      </label>
      <input
        name={`${sectionId}_${slugify(label)}`}
        type="number"
        value={Number.isFinite(value) ? value : 0}
        min={options?.min}
        step={options?.step}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        placeholder={options?.placeholder}
        className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-gold"
      />
    </div>
  )

  const renderToggleField = (
    label: string,
    value: boolean,
    onChange: (next: boolean) => void
  ) => (
    <div>
      <label className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">
        {label}
      </label>
      <div className="mt-1.5 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange(true)}
          className={`rounded-xl border px-3 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
            value
              ? 'border-gold/40 bg-gold/15 text-gold font-semibold'
              : 'border-white/10 bg-black/40 text-gray-400 hover:border-white/20'
          }`}
        >
          On
        </button>
        <button
          type="button"
          onClick={() => onChange(false)}
          className={`rounded-xl border px-3 py-2 text-xs uppercase tracking-[0.18em] transition-colors ${
            !value
              ? 'border-white/25 bg-white/[0.08] text-white font-semibold'
              : 'border-white/10 bg-black/40 text-gray-400 hover:border-white/20'
          }`}
        >
          Off
        </button>
      </div>
    </div>
  )

  const renderImageField = (
    label: string,
    value: string,
    onChange: (next: string) => void
  ) => (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">
          {label}
        </label>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => startUpload((url) => onChange(url))}
        >
          <Upload className="mr-1.5 h-3.5 w-3.5" />
          Upload
        </Button>
      </div>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="https://... or /categories/..."
        className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-gold"
      />
      {value ? (
        <div className="mt-2.5 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03]">
          <div
            className="h-32 sm:h-40 w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${value})` }}
          />
        </div>
      ) : null}
    </div>
  )

  const iconOptions = ['ShieldCheck', 'Sparkles', 'Star', 'Gem'] as const

  const renderSectionEditor = (section: CmsSectionDraft) => {
    const data = getSectionData(section.id)

    if (section.type === 'home.hero') {
      const slides = ensureArray<any>(data.slides, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            {renderNumberField(
              section.id,
              'Auto Slide Interval (ms)',
              Number(data.autoSlideMs ?? 5000),
              (next) =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  autoSlideMs: next || 5000,
                })),
              { min: 1500, step: 500, placeholder: '5000' }
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-white">Hero Slides ({slides.length})</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  updateSectionData(section.id, (current) => ({
                    ...current,
                    slides: [
                      ...ensureArray<any>(current.slides, []),
                      {
                        eyebrow: 'Luxury K-Beauty',
                        title: 'New Season Glow',
                        description: 'Discover curated Korean skincare essentials.',
                        accent: 'Authentic Seoul formulas delivered nationwide.',
                        image: '/hero-1.webp',
                        primaryHref: '/products',
                        primaryLabel: 'Shop Now',
                        secondaryHref: '/products?featured=true',
                        secondaryLabel: 'Explore',
                      },
                    ],
                  }))
                }
              >
                <Plus className="mr-1.5 h-3.5 w-3.5" />
                Add Slide
              </Button>
            </div>

            {slides.map((slide: any, index: number) => (
              <div
                key={`${section.id}_slide_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <p className="text-sm font-semibold text-white">
                    Slide {index + 1}: {stripCmsHtml(slide.title) || 'Untitled'}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={index === 0}
                      onClick={() =>
                        updateSectionData(section.id, (current) => {
                          const nextSlides = [...ensureArray<any>(current.slides, [])]
                          const item = nextSlides[index]
                          nextSlides.splice(index, 1)
                          nextSlides.splice(index - 1, 0, item)
                          return { ...current, slides: nextSlides }
                        })
                      }
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={index === slides.length - 1}
                      onClick={() =>
                        updateSectionData(section.id, (current) => {
                          const nextSlides = [...ensureArray<any>(current.slides, [])]
                          const item = nextSlides[index]
                          nextSlides.splice(index, 1)
                          nextSlides.splice(index + 1, 0, item)
                          return { ...current, slides: nextSlides }
                        })
                      }
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        updateSectionData(section.id, (current) => ({
                          ...current,
                          slides: ensureArray<any>(current.slides, []).filter(
                            (_: any, i: number) => i !== index
                          ),
                        }))
                      }
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-400" />
                    </Button>
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  {renderRichTextField('Eyebrow Badge', slide.eyebrow ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextSlides = [...ensureArray<any>(current.slides, [])]
                      nextSlides[index] = { ...nextSlides[index], eyebrow: next }
                      return { ...current, slides: nextSlides }
                    })
                  )}
                  {renderRichTextField('Headline Title', slide.title ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextSlides = [...ensureArray<any>(current.slides, [])]
                      nextSlides[index] = { ...nextSlides[index], title: next }
                      return { ...current, slides: nextSlides }
                    })
                  )}
                  <div className="lg:col-span-2">
                    {renderRichTextareaField('Description', slide.description ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextSlides = [...ensureArray<any>(current.slides, [])]
                        nextSlides[index] = { ...nextSlides[index], description: next }
                        return { ...current, slides: nextSlides }
                      })
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    {renderRichTextField('Accent Line', slide.accent ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextSlides = [...ensureArray<any>(current.slides, [])]
                        nextSlides[index] = { ...nextSlides[index], accent: next }
                        return { ...current, slides: nextSlides }
                      })
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    {renderImageField('Background Image', slide.image ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextSlides = [...ensureArray<any>(current.slides, [])]
                        nextSlides[index] = { ...nextSlides[index], image: next }
                        return { ...current, slides: nextSlides }
                      })
                    )}
                  </div>
                  {renderPlainField(section.id, 'Primary CTA Label', slide.primaryLabel ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextSlides = [...ensureArray<any>(current.slides, [])]
                      nextSlides[index] = { ...nextSlides[index], primaryLabel: next }
                      return { ...current, slides: nextSlides }
                    })
                  )}
                  {renderPlainField(section.id, 'Primary CTA Link', slide.primaryHref ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextSlides = [...ensureArray<any>(current.slides, [])]
                      nextSlides[index] = { ...nextSlides[index], primaryHref: next }
                      return { ...current, slides: nextSlides }
                    })
                  )}
                  {renderPlainField(section.id, 'Secondary CTA Label', slide.secondaryLabel ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextSlides = [...ensureArray<any>(current.slides, [])]
                      nextSlides[index] = { ...nextSlides[index], secondaryLabel: next }
                      return { ...current, slides: nextSlides }
                    })
                  )}
                  {renderPlainField(section.id, 'Secondary CTA Link', slide.secondaryHref ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextSlides = [...ensureArray<any>(current.slides, [])]
                      nextSlides[index] = { ...nextSlides[index], secondaryHref: next }
                      return { ...current, slides: nextSlides }
                    })
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'home.categories') {
      const items = ensureArray<any>(data.items, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Category Cards ({items.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  items: [
                    ...ensureArray<any>(current.items, []),
                    { name: 'New Category', slug: 'new-category', image: '/categories/Cleanser.jpg', description: '' },
                  ],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Category
            </Button>
          </div>

          <div className="space-y-3">
            {items.map((item: any, index: number) => (
              <div
                key={`${section.id}_cat_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
                  <p className="text-sm font-medium text-white">{item.name || `Category ${index + 1}`}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        items: ensureArray<any>(current.items, []).filter((_: any, i: number) => i !== index),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                <div className="grid gap-3 lg:grid-cols-2">
                  {renderPlainField(section.id, 'Name', item.name ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], name: next }
                      return { ...current, items: nextItems }
                    })
                  )}
                  {renderPlainField(section.id, 'Slug', item.slug ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], slug: slugify(next) }
                      return { ...current, items: nextItems }
                    }),
                    'cleanser'
                  )}
                  <div className="lg:col-span-2">
                    {renderImageField('Image', item.image ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextItems = [...ensureArray<any>(current.items, [])]
                        nextItems[index] = { ...nextItems[index], image: next }
                        return { ...current, items: nextItems }
                      })
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    {renderRichTextareaField('Description', item.description ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextItems = [...ensureArray<any>(current.items, [])]
                        nextItems[index] = { ...nextItems[index], description: next }
                        return { ...current, items: nextItems }
                      }),
                      2
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'home.bestSelling' || section.type === 'home.bestsellers') {
      const shots = ensureArray<any>(data.beautyShots, [])
      const products = ensureArray<any>(data.products, [])
      return (
        <div className="space-y-5">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
            {renderPlainField(section.id, 'CTA Label', data.ctaLabel ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, ctaLabel: next }))
            )}
            {renderPlainField(section.id, 'CTA Link', data.ctaHref ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, ctaHref: next }))
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-white">Beauty Editorial Shots ({shots.length})</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  updateSectionData(section.id, (current) => ({
                    ...current,
                    beautyShots: [...ensureArray<any>(current.beautyShots, []), { title: 'New Shot', image: '' }],
                  }))
                }
              >
                <Plus className="mr-1.5 h-3.5 w-3.5" />
                Add Shot
              </Button>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {shots.map((shot: any, index: number) => (
                <div
                  key={`${section.id}_shot_${index}`}
                  className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                    <p className="text-xs font-semibold text-white">Shot {index + 1}</p>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        updateSectionData(section.id, (current) => ({
                          ...current,
                          beautyShots: ensureArray<any>(current.beautyShots, []).filter(
                            (_: any, i: number) => i !== index
                          ),
                        }))
                      }
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-400" />
                    </Button>
                  </div>
                  {renderRichTextField('Caption', shot.title ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextShots = [...ensureArray<any>(current.beautyShots, [])]
                      nextShots[index] = { ...nextShots[index], title: next }
                      return { ...current, beautyShots: nextShots }
                    })
                  )}
                  {renderImageField('Image', shot.image ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextShots = [...ensureArray<any>(current.beautyShots, [])]
                      nextShots[index] = { ...nextShots[index], image: next }
                      return { ...current, beautyShots: nextShots }
                    })
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-white">Best Selling Products ({products.length})</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  updateSectionData(section.id, (current) => ({
                    ...current,
                    products: [
                      ...ensureArray<any>(current.products, []),
                      {
                        id: `best_${Date.now().toString(36)}`,
                        productId: `best_prod_${Date.now().toString(36)}`,
                        name: 'New Product',
                        slug: 'new-product',
                        image: '/categories/Cleanser.jpg',
                        price: 2200,
                        salePrice: 0,
                        rating: 5,
                        reviewCount: 0,
                        featured: false,
                        trending: true,
                        onSale: false,
                        stock: 15,
                      },
                    ],
                  }))
                }
              >
                <Plus className="mr-1.5 h-3.5 w-3.5" />
                Add Product
              </Button>
            </div>

            {products.map((product: any, index: number) => (
              <div
                key={`${section.id}_best_${product.id ?? index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <p className="text-sm font-medium text-white">
                    {product.name || `Product ${index + 1}`}
                  </p>
                  <div className="flex gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={index === 0}
                      onClick={() =>
                        updateSectionData(section.id, (current) => {
                          const nextProducts = [...ensureArray<any>(current.products, [])]
                          const item = nextProducts[index]
                          nextProducts.splice(index, 1)
                          nextProducts.splice(index - 1, 0, item)
                          return { ...current, products: nextProducts }
                        })
                      }
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      disabled={index === products.length - 1}
                      onClick={() =>
                        updateSectionData(section.id, (current) => {
                          const nextProducts = [...ensureArray<any>(current.products, [])]
                          const item = nextProducts[index]
                          nextProducts.splice(index, 1)
                          nextProducts.splice(index + 1, 0, item)
                          return { ...current, products: nextProducts }
                        })
                      }
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        updateSectionData(section.id, (current) => ({
                          ...current,
                          products: ensureArray<any>(current.products, []).filter(
                            (_: any, i: number) => i !== index
                          ),
                        }))
                      }
                    >
                      <Trash2 className="h-3.5 w-3.5 text-red-400" />
                    </Button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {renderPlainField(section.id, 'Name', product.name ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], name: next }
                      return { ...current, products: nextProducts }
                    })
                  )}
                  {renderPlainField(section.id, 'Slug', product.slug ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], slug: slugify(next) }
                      return { ...current, products: nextProducts }
                    })
                  )}
                  <div className="sm:col-span-2">
                    {renderImageField('Image', product.image ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextProducts = [...ensureArray<any>(current.products, [])]
                        nextProducts[index] = { ...nextProducts[index], image: next }
                        return { ...current, products: nextProducts }
                      })
                    )}
                  </div>
                  {renderNumberField(section.id, 'Price (৳)', Number(product.price ?? 0), (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], price: next }
                      return { ...current, products: nextProducts }
                    })
                  )}
                  {renderNumberField(section.id, 'Sale Price (৳)', Number(product.salePrice ?? 0), (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], salePrice: next || undefined }
                      return { ...current, products: nextProducts }
                    })
                  )}
                  {renderNumberField(section.id, 'Stock', Number(product.stock ?? 0), (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], stock: next }
                      return { ...current, products: nextProducts }
                    }),
                    { min: 0, step: 1 }
                  )}
                  {renderToggleField('On Sale', Boolean(product.onSale), (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], onSale: next }
                      return { ...current, products: nextProducts }
                    })
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'home.featuredProducts') {
      const products = ensureArray<any>(data.products, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
            {renderPlainField(section.id, 'CTA Label', data.ctaLabel ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, ctaLabel: next }))
            )}
            {renderPlainField(section.id, 'CTA Link', data.ctaHref ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, ctaHref: next }))
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Featured Products ({products.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  products: [
                    ...ensureArray<any>(current.products, []),
                    {
                      id: `feat_${Date.now().toString(36)}`,
                      productId: `feat_prod_${Date.now().toString(36)}`,
                      name: 'New Product',
                      slug: 'new-product',
                      image: '/categories/Cleanser.jpg',
                      price: 2500,
                      salePrice: 0,
                      rating: 5,
                      reviewCount: 0,
                      featured: true,
                      trending: false,
                      onSale: false,
                      stock: 15,
                    },
                  ],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Product
            </Button>
          </div>

          <div className="space-y-3">
            {products.map((product: any, index: number) => (
              <div
                key={`${section.id}_feat_${product.id ?? index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <p className="text-sm font-medium text-white">{product.name || `Product ${index + 1}`}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        products: ensureArray<any>(current.products, []).filter(
                          (_: any, i: number) => i !== index
                        ),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {renderPlainField(section.id, 'Name', product.name ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], name: next }
                      return { ...current, products: nextProducts }
                    })
                  )}
                  {renderPlainField(section.id, 'Slug', product.slug ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], slug: slugify(next) }
                      return { ...current, products: nextProducts }
                    })
                  )}
                  <div className="sm:col-span-2">
                    {renderImageField('Image', product.image ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextProducts = [...ensureArray<any>(current.products, [])]
                        nextProducts[index] = { ...nextProducts[index], image: next }
                        return { ...current, products: nextProducts }
                      })
                    )}
                  </div>
                  {renderNumberField(section.id, 'Price (৳)', Number(product.price ?? 0), (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], price: next }
                      return { ...current, products: nextProducts }
                    })
                  )}
                  {renderNumberField(section.id, 'Sale Price (৳)', Number(product.salePrice ?? 0), (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextProducts = [...ensureArray<any>(current.products, [])]
                      nextProducts[index] = { ...nextProducts[index], salePrice: next || undefined }
                      return { ...current, products: nextProducts }
                    })
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'home.allProductsMini') {
      const items = ensureArray<any>(data.items, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
            {renderPlainField(section.id, 'CTA Label', data.ctaLabel ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, ctaLabel: next }))
            )}
            {renderPlainField(section.id, 'CTA Link', data.ctaHref ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, ctaHref: next }))
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Mini Cards ({items.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  items: [
                    ...ensureArray<any>(current.items, []),
                    { name: 'New Item', slug: 'new-item', image: '/categories/Cleanser.jpg', price: '৳0' },
                  ],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Item
            </Button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {items.map((item: any, index: number) => (
              <div
                key={`${section.id}_mini_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <p className="text-xs font-semibold text-white">{item.name || `Item ${index + 1}`}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        items: ensureArray<any>(current.items, []).filter((_: any, i: number) => i !== index),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                {renderPlainField(section.id, 'Name', item.name ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], name: next }
                    return { ...current, items: nextItems }
                  })
                )}
                {renderPlainField(section.id, 'Slug', item.slug ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], slug: slugify(next) }
                    return { ...current, items: nextItems }
                  })
                )}
                {renderPlainField(section.id, 'Price Label', item.price ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], price: next }
                    return { ...current, items: nextItems }
                  }),
                  '৳2,650'
                )}
                {renderImageField('Image', item.image ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], image: next }
                    return { ...current, items: nextItems }
                  })
                )}
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'home.gallery') {
      const items = ensureArray<any>(data.items, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Gallery Items ({items.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  items: [
                    ...ensureArray<any>(current.items, []),
                    { title: 'New Mood', subtitle: 'Luxury skincare edit', image: '', span: '' },
                  ],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Image
            </Button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {items.map((item: any, index: number) => (
              <div
                key={`${section.id}_gallery_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <p className="text-xs font-semibold text-white">
                    {stripCmsHtml(item.title) || `Item ${index + 1}`}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        items: ensureArray<any>(current.items, []).filter((_: any, i: number) => i !== index),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                {renderPlainField(section.id, 'Title (Visibility Flag)', item.title ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], title: next }
                    return { ...current, items: nextItems }
                  })
                )}
                {renderRichTextField('Subtitle', item.subtitle ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], subtitle: next }
                    return { ...current, items: nextItems }
                  })
                )}
                {renderImageField('Image', item.image ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], image: next }
                    return { ...current, items: nextItems }
                  })
                )}
                {renderPlainField(section.id, 'Span (optional)', item.span ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], span: next }
                    return { ...current, items: nextItems }
                  }),
                  'md:row-span-2 or md:col-span-2'
                )}
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'home.brands') {
      const brands = ensureArray<string>(data.brands, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
            {renderRichTextField('Hero Badge', data.heroBadge ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, heroBadge: next }))
            )}
            {renderRichTextField('Hero Title', data.heroTitle ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, heroTitle: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Hero Description', data.heroDescription ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, heroDescription: next }))
              )}
            </div>
            <div className="lg:col-span-2">
              {renderImageField('Hero Image', data.heroImage ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, heroImage: next }))
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Brand Names ({brands.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  brands: [...ensureArray<string>(current.brands, []), 'New Brand'],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Brand
            </Button>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2">
            {brands.map((brand: string, index: number) => (
              <div
                key={`${section.id}_brandname_${index}`}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.025] p-2.5"
              >
                <input
                  value={brand}
                  onChange={(e) => {
                    const nextValue = e.target.value
                    updateSectionData(section.id, (current) => {
                      const nextBrands = [...ensureArray<string>(current.brands, [])]
                      nextBrands[index] = nextValue
                      return { ...current, brands: nextBrands }
                    })
                  }}
                  className="w-full rounded-lg border border-white/10 bg-black/50 px-3 py-2 text-sm text-white outline-none focus:border-gold"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="icon"
                  onClick={() =>
                    updateSectionData(section.id, (current) => ({
                      ...current,
                      brands: ensureArray<string>(current.brands, []).filter(
                        (_: string, i: number) => i !== index
                      ),
                    }))
                  }
                >
                  <Trash2 className="h-3.5 w-3.5 text-red-400" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'home.concerns') {
      const items = ensureArray<any>(data.items, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Concerns ({items.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  items: [...ensureArray<any>(current.items, []), { name: 'New Concern', icon: '✨' }],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Concern
            </Button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {items.map((item: any, index: number) => (
              <div
                key={`${section.id}_concern_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <p className="text-xs font-semibold text-white">{item.name || `Item ${index + 1}`}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        items: ensureArray<any>(current.items, []).filter((_: any, i: number) => i !== index),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                <div className="grid gap-3 grid-cols-[1fr_80px]">
                  {renderPlainField(section.id, 'Name', item.name ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], name: next }
                      return { ...current, items: nextItems }
                    })
                  )}
                  {renderPlainField(section.id, 'Icon', item.icon ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], icon: next }
                      return { ...current, items: nextItems }
                    }),
                    '✨'
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'home.reviews') {
      const items = ensureArray<any>(data.items, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Featured Reviews ({items.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  items: [
                    ...ensureArray<any>(current.items, []),
                    { name: 'New Customer', location: 'Dhaka', rating: 5, image: '', title: '', review: '' },
                  ],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Review
            </Button>
          </div>

          <div className="space-y-3">
            {items.map((review: any, index: number) => (
              <div
                key={`${section.id}_review_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <p className="text-sm font-medium text-white">{review.name || `Review ${index + 1}`}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        items: ensureArray<any>(current.items, []).filter((_: any, i: number) => i !== index),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  {renderPlainField(section.id, 'Customer Name', review.name ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], name: next }
                      return { ...current, items: nextItems }
                    })
                  )}
                  {renderPlainField(section.id, 'Location', review.location ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], location: next }
                      return { ...current, items: nextItems }
                    })
                  )}
                  {renderNumberField(section.id, 'Rating (1-5)', Number(review.rating ?? 5), (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], rating: Math.max(1, Math.min(5, next)) }
                      return { ...current, items: nextItems }
                    }),
                    { min: 1, step: 1 }
                  )}
                  <div className="sm:col-span-3">
                    {renderImageField('Customer Avatar', review.image ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextItems = [...ensureArray<any>(current.items, [])]
                        nextItems[index] = { ...nextItems[index], image: next }
                        return { ...current, items: nextItems }
                      })
                    )}
                  </div>
                  <div className="sm:col-span-3">
                    {renderRichTextField('Review Headline', review.title ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextItems = [...ensureArray<any>(current.items, [])]
                        nextItems[index] = { ...nextItems[index], title: next }
                        return { ...current, items: nextItems }
                      })
                    )}
                  </div>
                  <div className="sm:col-span-3">
                    {renderRichTextareaField('Review Quote', review.review ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextItems = [...ensureArray<any>(current.items, [])]
                        nextItems[index] = { ...nextItems[index], review: next }
                        return { ...current, items: nextItems }
                      }),
                      3
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'home.newsletter') {
      const images = ensureArray<any>(data.images, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
            {renderPlainField(section.id, 'Button Label', data.buttonLabel ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, buttonLabel: next }))
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Newsletter Visuals ({images.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  images: [...ensureArray<any>(current.images, []), { title: 'New Image', image: '' }],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Image
            </Button>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {images.map((image: any, index: number) => (
              <div
                key={`${section.id}_nl_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <p className="text-xs font-semibold text-white">Visual {index + 1}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        images: ensureArray<any>(current.images, []).filter((_: any, i: number) => i !== index),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                {renderPlainField(section.id, 'Alt Title', image.title ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextImages = [...ensureArray<any>(current.images, [])]
                    nextImages[index] = { ...nextImages[index], title: next }
                    return { ...current, images: nextImages }
                  })
                )}
                {renderImageField('Image', image.image ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextImages = [...ensureArray<any>(current.images, [])]
                    nextImages[index] = { ...nextImages[index], image: next }
                    return { ...current, images: nextImages }
                  })
                )}
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'brands.hero' || section.type === 'about.hero') {
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Badge', data.badge ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, badge: next }))
            )}
            {renderRichTextField('Headline Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
            {renderPlainField(section.id, 'Primary Button Label', data.primaryLabel ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, primaryLabel: next }))
            )}
            {renderPlainField(section.id, 'Primary Button Link', data.primaryHref ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, primaryHref: next }))
            )}
            {renderPlainField(section.id, 'Secondary Button Label', data.secondaryLabel ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, secondaryLabel: next }))
            )}
            {renderPlainField(section.id, 'Secondary Button Link', data.secondaryHref ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, secondaryHref: next }))
            )}
            <div className="lg:col-span-2">
              {renderImageField('Hero Image', data.heroImage ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, heroImage: next }))
              )}
            </div>
            {renderRichTextField('Side Card Eyebrow', data.sideCardEyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, sideCardEyebrow: next }))
            )}
            {renderRichTextField('Side Card Title', data.sideCardTitle ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, sideCardTitle: next }))
            )}
          </div>
        </div>
      )
    }

    if (section.type === 'brands.promises' || section.type === 'about.highlights') {
      const items = ensureArray<any>(data.items, [])
      return (
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">
              {section.type === 'brands.promises' ? 'Promise Cards' : 'Highlight Cards'} ({items.length})
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  items: [
                    ...ensureArray<any>(current.items, []),
                    { title: 'New Highlight', description: '', icon: 'Star' },
                  ],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Card
            </Button>
          </div>

          <div className="space-y-3">
            {items.map((item: any, index: number) => (
              <div
                key={`${section.id}_card_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <p className="text-sm font-medium text-white">
                    {stripCmsHtml(item.title) || `Card ${index + 1}`}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        items: ensureArray<any>(current.items, []).filter((_: any, i: number) => i !== index),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                <div className="grid gap-3 lg:grid-cols-2">
                  {renderRichTextField('Title', item.title ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], title: next }
                      return { ...current, items: nextItems }
                    })
                  )}
                  <div>
                    <label className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">
                      Icon
                    </label>
                    <select
                      value={item.icon ?? 'Star'}
                      onChange={(e) =>
                        updateSectionData(section.id, (current) => {
                          const nextItems = [...ensureArray<any>(current.items, [])]
                          nextItems[index] = { ...nextItems[index], icon: e.target.value }
                          return { ...current, items: nextItems }
                        })
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white outline-none focus:border-gold"
                    >
                      {iconOptions.map((option) => (
                        <option key={option} value={option} className="bg-black text-white">
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="lg:col-span-2">
                    {renderRichTextareaField('Description', item.description ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextItems = [...ensureArray<any>(current.items, [])]
                        nextItems[index] = { ...nextItems[index], description: next }
                        return { ...current, items: nextItems }
                      }),
                      2
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'brands.grid') {
      const items = ensureArray<any>(data.items, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
            <div className="lg:col-span-2">
              {renderRichTextareaField('Description', data.description ?? '', (next) =>
                updateSectionData(section.id, (current) => ({ ...current, description: next }))
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Brand Showcase Cards ({items.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  items: [
                    ...ensureArray<any>(current.items, []),
                    { name: 'New Brand', tagline: '', description: '', image: '', specialties: [] },
                  ],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Brand
            </Button>
          </div>

          <div className="space-y-3">
            {items.map((brand: any, index: number) => (
              <div
                key={`${section.id}_brand_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
                  <p className="text-sm font-medium text-white">{brand.name || `Brand ${index + 1}`}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        items: ensureArray<any>(current.items, []).filter((_: any, i: number) => i !== index),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                <div className="grid gap-3 lg:grid-cols-2">
                  {renderPlainField(section.id, 'Brand Name (filter key)', brand.name ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], name: next }
                      return { ...current, items: nextItems }
                    })
                  )}
                  {renderRichTextField('Tagline', brand.tagline ?? '', (next) =>
                    updateSectionData(section.id, (current) => {
                      const nextItems = [...ensureArray<any>(current.items, [])]
                      nextItems[index] = { ...nextItems[index], tagline: next }
                      return { ...current, items: nextItems }
                    })
                  )}
                  <div className="lg:col-span-2">
                    {renderRichTextareaField('Description', brand.description ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextItems = [...ensureArray<any>(current.items, [])]
                        nextItems[index] = { ...nextItems[index], description: next }
                        return { ...current, items: nextItems }
                      }),
                      2
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    {renderImageField('Image', brand.image ?? '', (next) =>
                      updateSectionData(section.id, (current) => {
                        const nextItems = [...ensureArray<any>(current.items, [])]
                        nextItems[index] = { ...nextItems[index], image: next }
                        return { ...current, items: nextItems }
                      })
                    )}
                  </div>
                  <div className="lg:col-span-2">
                    {renderPlainField(
                      section.id,
                      'Specialties (comma separated)',
                      ensureArray<string>(brand.specialties, []).join(', '),
                      (next) =>
                        updateSectionData(section.id, (current) => {
                          const nextItems = [...ensureArray<any>(current.items, [])]
                          nextItems[index] = { ...nextItems[index], specialties: splitCsv(next) }
                          return { ...current, items: nextItems }
                        }),
                      'Barrier Repair, Glow'
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'about.mission') {
      const paragraphs = ensureArray<string>(data.paragraphs, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-white">Mission Paragraphs ({paragraphs.length})</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  updateSectionData(section.id, (current) => ({
                    ...current,
                    paragraphs: [...ensureArray<string>(current.paragraphs, []), ''],
                  }))
                }
              >
                <Plus className="mr-1.5 h-3.5 w-3.5" />
                Add Paragraph
              </Button>
            </div>
            {paragraphs.map((paragraph: string, index: number) => (
              <div
                key={`${section.id}_p_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-3.5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">Paragraph {index + 1}</span>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        paragraphs: ensureArray<string>(current.paragraphs, []).filter(
                          (_: string, i: number) => i !== index
                        ),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                {renderRichTextareaField(`Paragraph ${index + 1} Content`, paragraph, (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextParagraphs = [...ensureArray<string>(current.paragraphs, [])]
                    nextParagraphs[index] = next
                    return { ...current, paragraphs: nextParagraphs }
                  }),
                  3
                )}
              </div>
            ))}
          </div>

          {renderImageField('Mission Image', data.image ?? '', (next) =>
            updateSectionData(section.id, (current) => ({ ...current, image: next }))
          )}
          {renderPlainField(section.id, 'Image Alt', data.imageAlt ?? '', (next) =>
            updateSectionData(section.id, (current) => ({ ...current, imageAlt: next }))
          )}
        </div>
      )
    }

    if (section.type === 'about.pillars') {
      const items = ensureArray<any>(data.items, [])
      return (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            {renderRichTextField('Eyebrow', data.eyebrow ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, eyebrow: next }))
            )}
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-white">Pillars ({items.length})</p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                updateSectionData(section.id, (current) => ({
                  ...current,
                  items: [...ensureArray<any>(current.items, []), { title: 'New Pillar', description: '' }],
                }))
              }
            >
              <Plus className="mr-1.5 h-3.5 w-3.5" />
              Add Pillar
            </Button>
          </div>

          <div className="space-y-3">
            {items.map((item: any, index: number) => (
              <div
                key={`${section.id}_pillar_${index}`}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2">
                  <p className="text-sm font-medium text-white">
                    {stripCmsHtml(item.title) || `Pillar ${index + 1}`}
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      updateSectionData(section.id, (current) => ({
                        ...current,
                        items: ensureArray<any>(current.items, []).filter((_: any, i: number) => i !== index),
                      }))
                    }
                  >
                    <Trash2 className="h-3.5 w-3.5 text-red-400" />
                  </Button>
                </div>
                {renderRichTextField('Title', item.title ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], title: next }
                    return { ...current, items: nextItems }
                  })
                )}
                {renderRichTextareaField('Description', item.description ?? '', (next) =>
                  updateSectionData(section.id, (current) => {
                    const nextItems = [...ensureArray<any>(current.items, [])]
                    nextItems[index] = { ...nextItems[index], description: next }
                    return { ...current, items: nextItems }
                  }),
                  2
                )}
              </div>
            ))}
          </div>
        </div>
      )
    }

    if (section.type === 'about.cta') {
      return (
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="lg:col-span-2">
            {renderRichTextField('Title', data.title ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, title: next }))
            )}
          </div>
          <div className="lg:col-span-2">
            {renderRichTextareaField('Description', data.description ?? '', (next) =>
              updateSectionData(section.id, (current) => ({ ...current, description: next }))
            )}
          </div>
          {renderPlainField(section.id, 'Primary Button Label', data.primaryLabel ?? '', (next) =>
            updateSectionData(section.id, (current) => ({ ...current, primaryLabel: next }))
          )}
          {renderPlainField(section.id, 'Primary Button Link', data.primaryHref ?? '', (next) =>
            updateSectionData(section.id, (current) => ({ ...current, primaryHref: next }))
          )}
          {renderPlainField(section.id, 'Secondary Button Label', data.secondaryLabel ?? '', (next) =>
            updateSectionData(section.id, (current) => ({ ...current, secondaryLabel: next }))
          )}
          {renderPlainField(section.id, 'Secondary Button Link', data.secondaryHref ?? '', (next) =>
            updateSectionData(section.id, (current) => ({ ...current, secondaryHref: next }))
          )}
        </div>
      )
    }

    return (
      <div className="rounded-xl border border-white/10 bg-black/30 p-4 text-xs sm:text-sm text-gray-400">
        Custom section type. Switch to <strong>JSON</strong> view above to edit raw fields.
      </div>
    )
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="CMS Studio"
        title={title}
        description="Customize text with fonts, bold, italic, underline, highlighters & colors. Reorder or toggle sections, then save to publish live."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/cms"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-white transition-colors hover:border-gold/40 hover:text-gold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Pages
            </Link>
            <Link
              href={liveHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3.5 text-xs font-medium text-white transition-colors hover:border-gold/40 hover:text-gold"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Live
            </Link>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleResetToDefaults}
              disabled={loading || saving}
            >
              <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
              Reset
            </Button>
            <Button
              type="button"
              variant="gold"
              size="sm"
              onClick={handleSave}
              disabled={saving || loading}
            >
              <Save className="mr-1.5 h-3.5 w-3.5" />
              {saving ? 'Saving...' : dirty ? 'Save Changes *' : 'Save Changes'}
            </Button>
          </div>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 space-y-5">
          <AdminPanel
            title="Page Sections"
            description="Expand any section to customize rich text, fonts, highlights, and images."
            action={
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={newSectionType}
                  onChange={(e) => setNewSectionType(e.target.value)}
                  className="h-9 rounded-full border border-white/15 bg-black/60 px-3.5 text-xs text-white outline-none focus:border-gold"
                >
                  {(PAGE_SECTION_OPTIONS[pageKey] ?? []).map((type) => (
                    <option key={type} value={type} className="bg-black text-white">
                      {SECTION_LABELS[type] || type}
                    </option>
                  ))}
                </select>
                <Button type="button" variant="outline" size="sm" onClick={addSection} disabled={loading || !page}>
                  <Plus className="mr-1.5 h-3.5 w-3.5" />
                  Add
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => expandAll(true)}>
                  Expand All
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={() => expandAll(false)}>
                  Collapse All
                </Button>
              </div>
            }
          >
            {loading || !page ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-sm text-gray-400">
                Loading CMS content...
              </div>
            ) : (
              <div className="space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                  <label className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">
                    Page Title
                  </label>
                  <input
                    value={page.title}
                    onChange={(e) => {
                      setPage({ ...page, title: e.target.value })
                      setDirty(true)
                    }}
                    className="mt-1.5 w-full rounded-xl border border-white/10 bg-black/50 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-gold"
                  />
                </div>

                {page.sections.map((section, index) => {
                  const isExpanded = Boolean(expandedSections[section.id])
                  const label = SECTION_LABELS[section.type] || section.type
                  return (
                    <div
                      key={section.id}
                      className={`rounded-2xl border transition-colors ${
                        section.enabled
                          ? 'border-white/10 bg-white/[0.03]'
                          : 'border-white/5 bg-white/[0.01] opacity-70'
                      }`}
                    >
                      {/* Collapsible Section Header */}
                      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                        <button
                          type="button"
                          onClick={() => toggleExpand(section.id)}
                          className="flex min-w-0 flex-1 items-center gap-3 text-left"
                        >
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-xs font-semibold text-gold">
                            {index + 1}
                          </span>
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <p className="truncate text-sm sm:text-base font-semibold text-white">
                                {label}
                              </p>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] uppercase tracking-wider font-medium ${
                                  section.enabled
                                    ? 'bg-emerald-500/15 text-emerald-300'
                                    : 'bg-white/10 text-gray-400'
                                }`}
                              >
                                {section.enabled ? 'Live' : 'Hidden'}
                              </span>
                            </div>
                            <p className="truncate text-[11px] text-gray-500">{section.type}</p>
                          </div>
                          <ChevronDown
                            className={`ml-auto h-4 w-4 shrink-0 text-gray-400 transition-transform ${
                              isExpanded ? 'rotate-180 text-gold' : ''
                            }`}
                          />
                        </button>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => toggleSection(section.id)}
                          >
                            {section.enabled ? (
                              <>
                                <EyeOff className="mr-1 h-3.5 w-3.5" />
                                Hide
                              </>
                            ) : (
                              <>
                                <Eye className="mr-1 h-3.5 w-3.5" />
                                Show
                              </>
                            )}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setExpandedSections((curr) => ({ ...curr, [section.id]: true }))
                              setShowAdvanced((current) => ({
                                ...current,
                                [section.id]: !current[section.id],
                              }))
                            }}
                          >
                            {showAdvanced[section.id] ? 'Visual' : 'JSON'}
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => moveSection(section.id, 'up')}
                            disabled={index === 0}
                            title="Move up"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => moveSection(section.id, 'down')}
                            disabled={index === page.sections.length - 1}
                            title="Move down"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="icon"
                            onClick={() => removeSection(section.id)}
                            title="Remove section"
                          >
                            <Trash2 className="h-3.5 w-3.5 text-red-400" />
                          </Button>
                        </div>
                      </div>

                      {/* Section Body */}
                      {isExpanded && (
                        <div className="border-t border-white/10 p-4">
                          {showAdvanced[section.id] ? (
                            <>
                              <label className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
                                Advanced JSON
                              </label>
                              <textarea
                                value={dataText[section.id] ?? '{}'}
                                onChange={(e) => {
                                  setDirty(true)
                                  setDataText((current) => ({
                                    ...current,
                                    [section.id]: e.target.value,
                                  }))
                                }}
                                className="mt-2 h-64 w-full rounded-xl border border-white/10 bg-black/60 p-3 font-mono text-xs text-white outline-none focus:border-gold"
                              />
                            </>
                          ) : (
                            <div className="space-y-4">{renderSectionEditor(section)}</div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </AdminPanel>
        </div>

        {/* Right Sidebar: Media Upload + Quick Guide */}
        <div className="space-y-5 xl:sticky xl:top-24 xl:self-start">
          <AdminPanel
            title="Publish Bar"
            description={dirty ? 'You have unsaved edits ready to publish.' : 'All CMS changes are synced.'}
          >
            <div className="flex flex-col gap-2.5">
              <Button
                type="button"
                variant="gold"
                className="w-full"
                onClick={handleSave}
                disabled={saving || loading}
              >
                <Save className="mr-2 h-4 w-4" />
                {saving ? 'Publishing...' : 'Publish Changes'}
              </Button>
              <Link
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] text-xs font-medium text-gray-200 transition-colors hover:border-gold/40 hover:text-gold"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Preview Live Page
              </Link>
            </div>
          </AdminPanel>

          <AdminPanel
            title="Media Upload"
            description="Upload images to Cloudinary or click Upload inside any image field."
            action={
              <Button type="button" variant="outline" size="sm" onClick={() => startUpload()} disabled={loading}>
                <Upload className="mr-1.5 h-3.5 w-3.5" />
                Upload
              </Button>
            }
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={async (e) => {
                const file = e.target.files?.[0]
                e.target.value = ''
                if (!file) return
                try {
                  const url = await uploadFile(file)
                  setLastUploadUrl(url)

                  const apply = pendingImageApplyRef.current
                  pendingImageApplyRef.current = null

                  if (apply) {
                    apply(url)
                    toast.success('Image uploaded')
                    return
                  }

                  try {
                    await navigator.clipboard.writeText(url)
                    toast.success('Image uploaded (URL copied)')
                  } catch {
                    toast.success('Image uploaded')
                  }
                } catch {
                  toast.error('Upload failed')
                }
              }}
            />

            {lastUploadUrl ? (
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400">
                  Last Upload URL
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <input
                    value={lastUploadUrl}
                    readOnly
                    className="w-full rounded-lg border border-white/10 bg-black/50 px-3 py-2 text-xs text-white outline-none"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(lastUploadUrl)
                        toast.success('Copied')
                      } catch {
                        toast.error('Copy failed')
                      }
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-white/10 bg-white/[0.02] p-5 text-center text-xs text-gray-400">
                Upload an image to generate a Cloudinary CDN URL.
              </div>
            )}
          </AdminPanel>
        </div>
      </div>
    </div>
  )
}
