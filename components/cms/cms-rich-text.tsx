'use client'

import { useMemo } from 'react'
import { sanitizeCmsHtml, hasCmsFormatting } from '@/lib/cms/rich-text'
import { cn } from '@/lib/utils/cn'

type CmsRichTextProps = {
  content?: string | null
  fallback?: string
  as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3'
  className?: string
}

export default function CmsRichText({
  content,
  fallback = '',
  as: Component = 'span',
  className,
}: CmsRichTextProps) {
  const raw = typeof content === 'string' && content.trim().length > 0 ? content : fallback

  const sanitized = useMemo(() => {
    if (!raw) return ''
    if (!hasCmsFormatting(raw)) return null
    return sanitizeCmsHtml(raw)
  }, [raw])

  if (!raw) return null

  if (sanitized === null) {
    return <Component className={cn('cms-rich-text', className)}>{raw}</Component>
  }

  return (
    <Component
      className={cn('cms-rich-text', className)}
      dangerouslySetInnerHTML={{ __html: sanitized }}
    />
  )
}
