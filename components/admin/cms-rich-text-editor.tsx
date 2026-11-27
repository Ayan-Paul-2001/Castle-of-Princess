'use client'

import { useEffect, useRef, useState } from 'react'
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  Highlighter,
  Palette,
  Type,
  RemoveFormatting,
  AlignLeft,
  AlignCenter,
  AlignRight,
} from 'lucide-react'
import {
  CMS_COLOR_OPTIONS,
  CMS_FONT_OPTIONS,
  CMS_HIGHLIGHT_OPTIONS,
  CMS_SIZE_OPTIONS,
  sanitizeCmsHtml,
} from '@/lib/cms/rich-text'
import { cn } from '@/lib/utils/cn'

type CmsRichTextEditorProps = {
  label: string
  value: string
  onChange: (nextHtml: string) => void
  multiline?: boolean
  placeholder?: string
  rows?: number
}

export default function CmsRichTextEditor({
  label,
  value,
  onChange,
  multiline = false,
  placeholder = 'Enter text...',
  rows = 3,
}: CmsRichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null)
  const savedRangeRef = useRef<Range | null>(null)
  const isInternalChangeRef = useRef(false)
  const [openMenu, setOpenMenu] = useState<'highlight' | 'color' | null>(null)
  const [activeFont, setActiveFont] = useState('')
  const [activeSize, setActiveSize] = useState('')

  // Keep DOM synchronized when switching sections or loading CMS data
  useEffect(() => {
    const el = editorRef.current
    if (!el) return
    if (isInternalChangeRef.current) {
      isInternalChangeRef.current = false
      return
    }
    const safeHtml = sanitizeCmsHtml(value || '')
    if (el.innerHTML !== safeHtml) {
      el.innerHTML = safeHtml
    }
  }, [value])

  const saveSelection = () => {
    const sel = window.getSelection()
    if (!sel || sel.rangeCount === 0) return
    const range = sel.getRangeAt(0)
    if (editorRef.current && editorRef.current.contains(range.commonAncestorContainer)) {
      savedRangeRef.current = range.cloneRange()
    }
  }

  const restoreSelection = () => {
    const el = editorRef.current
    if (!el) return null
    el.focus()
    const sel = window.getSelection()
    if (!sel) return null
    if (savedRangeRef.current) {
      try {
        sel.removeAllRanges()
        sel.addRange(savedRangeRef.current)
      } catch {
        // Fallback to current selection
      }
    }
    if (sel.rangeCount === 0) {
      const range = document.createRange()
      range.selectNodeContents(el)
      sel.addRange(range)
    }
    return sel
  }

  const emitChange = () => {
    const el = editorRef.current
    if (!el) return
    isInternalChangeRef.current = true
    const rawHtml = el.innerHTML
    const plain = el.textContent?.trim() || ''
    if (!plain) {
      onChange('')
      return
    }
    const cleaned = sanitizeCmsHtml(rawHtml)
    onChange(cleaned)
  }

  const runCommand = (command: 'bold' | 'italic' | 'underline' | 'strikeThrough') => {
    const el = editorRef.current
    if (!el) return
    const sel = restoreSelection()
    if (sel && sel.rangeCount > 0) {
      const range = sel.getRangeAt(0)
      if (range.collapsed && el.textContent && el.textContent.trim().length > 0) {
        range.selectNodeContents(el)
        sel.removeAllRanges()
        sel.addRange(range)
      }
    }
    document.execCommand(command, false)
    saveSelection()
    emitChange()
  }

  const unwrapAttribute = (tagName: 'span' | 'mark', attrName: string) => {
    const el = editorRef.current
    if (!el) return
    el.querySelectorAll(`${tagName}[${attrName}]`).forEach((node) => {
      node.removeAttribute(attrName)
      if (node.attributes.length === 0 || tagName === 'mark') {
        const parent = node.parentNode
        if (parent) {
          while (node.firstChild) {
            parent.insertBefore(node.firstChild, node)
          }
          parent.removeChild(node)
        }
      }
    })
    emitChange()
  }

  const wrapSelectionWithElement = (
    tagName: 'span' | 'mark' | 'div',
    attrs: Record<string, string>
  ) => {
    const el = editorRef.current
    if (!el) return
    const sel = restoreSelection()
    if (!sel || sel.rangeCount === 0) return

    const range = sel.getRangeAt(0)

    // If nothing is selected, apply to the whole field content so one click styles the field
    if (range.collapsed) {
      range.selectNodeContents(el)
    }

    const wrapper = document.createElement(tagName)
    Object.entries(attrs).forEach(([k, v]) => wrapper.setAttribute(k, v))

    try {
      const fragment = range.extractContents()
      // Remove duplicate nested attributes of the same type inside the extracted fragment
      const attrKeys = Object.keys(attrs)
      fragment.querySelectorAll(tagName).forEach((nested) => {
        const matchesSameAttr = attrKeys.some((k) => nested.hasAttribute(k))
        if (matchesSameAttr) {
          const parent = nested.parentNode
          if (parent) {
            while (nested.firstChild) {
              parent.insertBefore(nested.firstChild, nested)
            }
            parent.removeChild(nested)
          }
        }
      })

      wrapper.appendChild(fragment)
      range.insertNode(wrapper)

      const nextRange = document.createRange()
      nextRange.selectNodeContents(wrapper)
      sel.removeAllRanges()
      sel.addRange(nextRange)
      savedRangeRef.current = nextRange.cloneRange()
    } catch {
      // Safe fallback
    }

    emitChange()
  }

  const clearFormatting = () => {
    const el = editorRef.current
    if (!el) return
    const sel = restoreSelection()
    if (!sel || sel.rangeCount === 0) return
    const range = sel.getRangeAt(0)

    if (range.collapsed) {
      const plain = el.textContent || ''
      el.textContent = plain
    } else {
      const text = range.toString()
      range.deleteContents()
      range.insertNode(document.createTextNode(text))
    }

    setActiveFont('')
    setActiveSize('')
    setOpenMenu(null)
    emitChange()
  }

  const applyAlignment = (align: 'left' | 'center' | 'right') => {
    const el = editorRef.current
    if (!el) return
    // Remove previous top-level align wrappers if present, then wrap
    const currentHtml = el.innerHTML
    const cleaned = sanitizeCmsHtml(currentHtml).replace(
      /^<div data-cms-align="(?:left|center|right)">([\s\S]*)<\/div>$/i,
      '$1'
    )
    el.innerHTML = `<div data-cms-align="${align}">${cleaned}</div>`
    emitChange()
  }

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium">
          {label}
        </label>
        <span className="text-[10px] text-gray-500">
          Select text (or click directly) to style
        </span>
      </div>

      {/* Rich Text Toolbar */}
      <div className="rounded-2xl border border-white/10 bg-black/50 transition-colors focus-within:border-gold/60">
        <div className="flex flex-wrap items-center gap-1 border-b border-white/10 bg-white/[0.03] px-2 py-1.5 rounded-t-2xl">
          {/* Font Family */}
          <div className="relative flex items-center">
            <Type className="pointer-events-none absolute left-2 h-3.5 w-3.5 text-gold/80" />
            <select
              aria-label={`${label} font family`}
              value={activeFont}
              onMouseDown={saveSelection}
              onChange={(e) => {
                const fontId = e.target.value
                setActiveFont(fontId)
                if (fontId) {
                  wrapSelectionWithElement('span', { 'data-cms-font': fontId })
                } else {
                  unwrapAttribute('span', 'data-cms-font')
                }
              }}
              className="h-7 rounded-lg border border-white/10 bg-black/70 pl-7 pr-2 text-xs text-gray-200 outline-none focus:border-gold cursor-pointer"
            >
              {CMS_FONT_OPTIONS.map((font) => (
                <option key={font.id || 'default'} value={font.id} className="bg-black text-white">
                  {font.label}
                </option>
              ))}
            </select>
          </div>

          {/* Font Size */}
          <select
            aria-label={`${label} text size`}
            value={activeSize}
            onMouseDown={saveSelection}
            onChange={(e) => {
              const sizeId = e.target.value
              setActiveSize(sizeId)
              if (sizeId) {
                wrapSelectionWithElement('span', { 'data-cms-size': sizeId })
              } else {
                unwrapAttribute('span', 'data-cms-size')
              }
            }}
            className="h-7 rounded-lg border border-white/10 bg-black/70 px-2 text-xs text-gray-200 outline-none focus:border-gold cursor-pointer"
          >
            {CMS_SIZE_OPTIONS.map((sz) => (
              <option key={sz.id || 'default'} value={sz.id} className="bg-black text-white">
                {sz.label}
              </option>
            ))}
          </select>

          <div className="mx-0.5 h-4 w-px bg-white/10" />

          {/* Bold, Italic, Underline, Strikethrough */}
          <button
            type="button"
            title="Bold"
            onMouseDown={(e) => {
              e.preventDefault()
              saveSelection()
              runCommand('bold')
            }}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-300 hover:bg-white/10 hover:text-gold transition-colors"
          >
            <Bold className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            title="Italic"
            onMouseDown={(e) => {
              e.preventDefault()
              saveSelection()
              runCommand('italic')
            }}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-300 hover:bg-white/10 hover:text-gold transition-colors"
          >
            <Italic className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            title="Underline"
            onMouseDown={(e) => {
              e.preventDefault()
              saveSelection()
              runCommand('underline')
            }}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-300 hover:bg-white/10 hover:text-gold transition-colors"
          >
            <Underline className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            title="Strikethrough"
            onMouseDown={(e) => {
              e.preventDefault()
              saveSelection()
              runCommand('strikeThrough')
            }}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-300 hover:bg-white/10 hover:text-gold transition-colors"
          >
            <Strikethrough className="h-3.5 w-3.5" />
          </button>

          <div className="mx-0.5 h-4 w-px bg-white/10" />

          {/* Highlighter Picker */}
          <div className="relative">
            <button
              type="button"
              title="Highlight text"
              onMouseDown={(e) => {
                e.preventDefault()
                saveSelection()
                setOpenMenu((curr) => (curr === 'highlight' ? null : 'highlight'))
              }}
              className={cn(
                'flex h-7 items-center gap-1 rounded-lg px-2 text-xs transition-colors',
                openMenu === 'highlight'
                  ? 'bg-gold/20 text-gold'
                  : 'text-gray-300 hover:bg-white/10 hover:text-gold'
              )}
            >
              <Highlighter className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Highlight</span>
            </button>

            {openMenu === 'highlight' && (
              <div className="absolute left-0 top-full z-40 mt-1.5 flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/95 p-2 shadow-2xl backdrop-blur-xl">
                {CMS_HIGHLIGHT_OPTIONS.map((hl) => (
                  <button
                    key={hl.id}
                    type="button"
                    title={hl.label}
                    onMouseDown={(e) => {
                      e.preventDefault()
                      wrapSelectionWithElement('mark', { 'data-highlight': hl.id })
                      setOpenMenu(null)
                    }}
                    className={cn(
                      'h-6 w-6 rounded-full border transition-transform hover:scale-110',
                      hl.swatch
                    )}
                  />
                ))}
                <button
                  type="button"
                  title="Remove highlight"
                  onMouseDown={(e) => {
                    e.preventDefault()
                    unwrapAttribute('mark', 'data-highlight')
                    setOpenMenu(null)
                  }}
                  className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 text-[11px] text-gray-300 hover:border-red-400 hover:text-red-300"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {/* Text Color Picker */}
          <div className="relative">
            <button
              type="button"
              title="Text color"
              onMouseDown={(e) => {
                e.preventDefault()
                saveSelection()
                setOpenMenu((curr) => (curr === 'color' ? null : 'color'))
              }}
              className={cn(
                'flex h-7 items-center gap-1 rounded-lg px-2 text-xs transition-colors',
                openMenu === 'color'
                  ? 'bg-gold/20 text-gold'
                  : 'text-gray-300 hover:bg-white/10 hover:text-gold'
              )}
            >
              <Palette className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Color</span>
            </button>

            {openMenu === 'color' && (
              <div className="absolute left-0 top-full z-40 mt-1.5 flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/95 p-2 shadow-2xl backdrop-blur-xl">
                {CMS_COLOR_OPTIONS.map((clr) => (
                  <button
                    key={clr.id}
                    type="button"
                    title={clr.label}
                    onMouseDown={(e) => {
                      e.preventDefault()
                      wrapSelectionWithElement('span', { 'data-cms-color': clr.id })
                      setOpenMenu(null)
                    }}
                    style={{ backgroundColor: clr.hex }}
                    className="h-6 w-6 rounded-full border border-white/30 transition-transform hover:scale-110"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Alignment (multiline fields only) */}
          {multiline && (
            <>
              <div className="mx-0.5 h-4 w-px bg-white/10" />
              <button
                type="button"
                title="Align Left"
                onMouseDown={(e) => {
                  e.preventDefault()
                  applyAlignment('left')
                }}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-300 hover:bg-white/10 hover:text-gold transition-colors"
              >
                <AlignLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Align Center"
                onMouseDown={(e) => {
                  e.preventDefault()
                  applyAlignment('center')
                }}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-300 hover:bg-white/10 hover:text-gold transition-colors"
              >
                <AlignCenter className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                title="Align Right"
                onMouseDown={(e) => {
                  e.preventDefault()
                  applyAlignment('right')
                }}
                className="flex h-7 w-7 items-center justify-center rounded-lg text-gray-300 hover:bg-white/10 hover:text-gold transition-colors"
              >
                <AlignRight className="h-3.5 w-3.5" />
              </button>
            </>
          )}

          {/* Clear Formatting */}
          <button
            type="button"
            title="Clear formatting"
            onMouseDown={(e) => {
              e.preventDefault()
              clearFormatting()
            }}
            className="ml-auto flex h-7 items-center gap-1 rounded-lg px-2 text-xs text-gray-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <RemoveFormatting className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Clear</span>
          </button>
        </div>

        {/* Editable WYSIWYG Canvas */}
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-label={label}
          aria-multiline={multiline}
          data-placeholder={placeholder}
          onInput={emitChange}
          onMouseUp={saveSelection}
          onKeyUp={saveSelection}
          onBlur={() => {
            saveSelection()
            emitChange()
          }}
          onKeyDown={(e) => {
            if (!multiline && e.key === 'Enter') {
              e.preventDefault()
            }
          }}
          onPaste={(e) => {
            e.preventDefault()
            const text = e.clipboardData.getData('text/plain')
            document.execCommand('insertText', false, multiline ? text : text.replace(/\r?\n/g, ' '))
            emitChange()
          }}
          style={multiline ? { minHeight: `${Math.max(rows, 2) * 1.65}rem` } : undefined}
          className={cn(
            'cms-rich-text cms-editor-surface w-full px-3.5 py-2.5 text-sm text-white outline-none leading-relaxed break-words',
            multiline ? 'min-h-[84px]' : 'min-h-[40px]'
          )}
        />
      </div>
    </div>
  )
}
