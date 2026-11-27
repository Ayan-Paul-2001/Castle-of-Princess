import sanitizeHtml from 'sanitize-html'

export const CMS_FONT_OPTIONS = [
  { id: '', label: 'Default Font', previewClass: '' },
  { id: 'playfair', label: 'Playfair Display', previewClass: 'font-playfair' },
  { id: 'cormorant', label: 'Cormorant Garamond', previewClass: 'font-cormorant' },
  { id: 'cinzel', label: 'Cinzel Royal', previewClass: 'font-cinzel' },
  { id: 'bodoni', label: 'Bodoni Moda', previewClass: 'font-bodoni' },
  { id: 'lora', label: 'Lora Editorial', previewClass: 'font-lora' },
  { id: 'jakarta', label: 'Plus Jakarta Sans', previewClass: 'font-jakarta' },
  { id: 'inter', label: 'Inter Clean', previewClass: 'font-inter' },
] as const

export const CMS_SIZE_OPTIONS = [
  { id: '', label: 'Size' },
  { id: 'sm', label: 'Small' },
  { id: 'md', label: 'Normal' },
  { id: 'lg', label: 'Large' },
  { id: 'xl', label: 'X-Large' },
] as const

export const CMS_HIGHLIGHT_OPTIONS = [
  { id: 'gold', label: 'Gold Glow', swatch: 'bg-[#d4af37]/60 border-[#d4af37]' },
  { id: 'rose', label: 'Rose Silk', swatch: 'bg-[#e896aa]/60 border-[#e896aa]' },
  { id: 'champagne', label: 'Champagne', swatch: 'bg-[#f5e6a3]/55 border-[#f5e6a3]' },
  { id: 'mint', label: 'Mint Calm', swatch: 'bg-emerald-400/45 border-emerald-400' },
] as const

export const CMS_COLOR_OPTIONS = [
  { id: 'gold', label: 'Royal Gold', hex: '#d4af37' },
  { id: 'champagne', label: 'Champagne', hex: '#f5e6a3' },
  { id: 'rose', label: 'Blush Rose', hex: '#f2b8c6' },
  { id: 'white', label: 'Pure White', hex: '#ffffff' },
  { id: 'silver', label: 'Soft Silver', hex: '#cbd5e1' },
] as const

const ALLOWED_FONTS = new Set([
  'playfair',
  'cormorant',
  'cinzel',
  'bodoni',
  'lora',
  'jakarta',
  'inter',
])
const ALLOWED_SIZES = new Set(['sm', 'md', 'lg', 'xl'])
const ALLOWED_HIGHLIGHTS = new Set(['gold', 'rose', 'champagne', 'mint'])
const ALLOWED_COLORS = new Set(['gold', 'champagne', 'rose', 'white', 'silver'])
const ALLOWED_ALIGNS = new Set(['left', 'center', 'right'])

export function sanitizeCmsHtml(input?: string | null): string {
  if (!input || typeof input !== 'string') return ''

  return sanitizeHtml(input, {
    allowedTags: ['strong', 'b', 'em', 'i', 'u', 's', 'strike', 'mark', 'span', 'br', 'p', 'div'],
    allowedAttributes: {
      span: ['data-cms-font', 'data-cms-size', 'data-cms-color'],
      mark: ['data-highlight'],
      div: ['data-cms-align'],
      p: ['data-cms-align'],
    },
    transformTags: {
      b: 'strong',
      i: 'em',
      strike: 's',
      span: (tagName, attribs) => {
        const clean: Record<string, string> = {}
        if (attribs['data-cms-font'] && ALLOWED_FONTS.has(attribs['data-cms-font'])) {
          clean['data-cms-font'] = attribs['data-cms-font']
        }
        if (attribs['data-cms-size'] && ALLOWED_SIZES.has(attribs['data-cms-size'])) {
          clean['data-cms-size'] = attribs['data-cms-size']
        }
        if (attribs['data-cms-color'] && ALLOWED_COLORS.has(attribs['data-cms-color'])) {
          clean['data-cms-color'] = attribs['data-cms-color']
        }
        return { tagName, attribs: clean }
      },
      mark: (tagName, attribs) => {
        const highlight =
          attribs['data-highlight'] && ALLOWED_HIGHLIGHTS.has(attribs['data-highlight'])
            ? attribs['data-highlight']
            : 'gold'
        return { tagName, attribs: { 'data-highlight': highlight } }
      },
      div: (tagName, attribs) => {
        const clean: Record<string, string> = {}
        if (attribs['data-cms-align'] && ALLOWED_ALIGNS.has(attribs['data-cms-align'])) {
          clean['data-cms-align'] = attribs['data-cms-align']
        }
        return { tagName, attribs: clean }
      },
      p: (tagName, attribs) => {
        const clean: Record<string, string> = {}
        if (attribs['data-cms-align'] && ALLOWED_ALIGNS.has(attribs['data-cms-align'])) {
          clean['data-cms-align'] = attribs['data-cms-align']
        }
        return { tagName, attribs: clean }
      },
    },
  })
}

export function stripCmsHtml(input?: string | null): string {
  if (!input || typeof input !== 'string') return ''
  return sanitizeHtml(input, { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, ' ')
    .trim()
}

export function hasCmsFormatting(input?: string | null): boolean {
  if (!input || typeof input !== 'string') return false
  return /<(strong|b|em|i|u|s|strike|mark|span|br|p|div)\b/i.test(input)
}
