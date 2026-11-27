'use client'

import { useEffect, useState } from 'react'
import type { CmsPageSeed } from '@/lib/cms/default-pages'
import { defaultCmsPages } from '@/lib/cms/default-pages'

const CMS_CACHE_PREFIX = 'cop_cms_page_v1_'

export function writeCmsLocalCache(key: CmsPageSeed['key'], page: CmsPageSeed) {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(`${CMS_CACHE_PREFIX}${key}`, JSON.stringify(page))
    window.dispatchEvent(new CustomEvent('cop:cmsUpdated', { detail: { key } }))
  } catch {
    // Ignore storage quota errors
  }
}

export function useCmsPage(key: CmsPageSeed['key']) {
  const [page, setPage] = useState<CmsPageSeed>(defaultCmsPages[key])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let ignore = false

    const readCached = () => {
      if (typeof window === 'undefined') return
      try {
        const raw = localStorage.getItem(`${CMS_CACHE_PREFIX}${key}`)
        if (!raw) return
        const parsed = JSON.parse(raw) as CmsPageSeed
        if (parsed?.sections?.length) {
          setPage(parsed)
        }
      } catch {
        // Ignore malformed cache
      }
    }

    const loadFromApi = async () => {
      try {
        setLoading(true)
        const response = await fetch(`/api/cms/${key}`, { cache: 'no-store' })
        if (!response.ok) return
        const json = (await response.json()) as CmsPageSeed
        if (ignore) return
        if (json?.sections?.length) {
          setPage((prev) => {
            const prevStr = JSON.stringify(prev)
            const nextStr = JSON.stringify(json)
            return prevStr === nextStr ? prev : json
          })
          try {
            localStorage.setItem(`${CMS_CACHE_PREFIX}${key}`, JSON.stringify(json))
          } catch {
            // Ignore storage errors
          }
        }
      } catch {
        // Fallback to cached or default CMS page
      } finally {
        if (!ignore) setLoading(false)
      }
    }

    readCached()
    loadFromApi()

    const handleCmsUpdated = (event: Event) => {
      const detailKey = (event as CustomEvent<{ key?: string }>)?.detail?.key
      if (!detailKey || detailKey === key) {
        readCached()
        loadFromApi()
      }
    }

    const handleStorage = (event: StorageEvent) => {
      if (event.key === `${CMS_CACHE_PREFIX}${key}`) {
        readCached()
      }
    }

    window.addEventListener('cop:cmsUpdated', handleCmsUpdated)
    window.addEventListener('storage', handleStorage)

    return () => {
      ignore = true
      window.removeEventListener('cop:cmsUpdated', handleCmsUpdated)
      window.removeEventListener('storage', handleStorage)
    }
  }, [key])

  return { page, loading }
}
