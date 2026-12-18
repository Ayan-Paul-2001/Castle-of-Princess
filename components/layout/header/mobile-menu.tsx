import Link from 'next/link'
import { ArrowRight, ChevronRight, Heart, User, type LucideIcon } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, type CSSProperties, type RefObject } from 'react'
import { useNavigationGlow } from './use-navigation-glow'

type MobileMenuProps = {
  items: { href: string; name: string; icon: LucideIcon }[]
  pathname: string
  signedIn: boolean
  wishlistCount: number
  open: boolean
  setOpen: (open: boolean) => void
  toggle: RefObject<HTMLButtonElement>
}

const OPEN_DURATION = 460
const CLOSE_DURATION = 340

function itemStyle(index: number): CSSProperties {
  return { '--i': index } as CSSProperties
}

export function MobileMenu({ items, pathname, signedIn, wishlistCount, open, setOpen, toggle }: MobileMenuProps) {
  const layer = useRef<HTMLDivElement>(null)
  const revealValue = useRef(0)
  const { canvas, setReveal } = useNavigationGlow(true, open)

  useLayoutEffect(() => {
    const menu = layer.current
    if (!menu) return

    menu.toggleAttribute('inert', !open)
    if (!open && revealValue.current <= 0) {
      menu.style.setProperty('--reveal', '0')
      setReveal(0, false)
      menu.hidden = true
      return
    }

    const motion = window.matchMedia('(prefers-reduced-motion: no-preference) and (width < 1024px)')
    menu.hidden = false

    if (!motion.matches) {
      const target = open ? 1 : 0
      revealValue.current = target
      menu.style.setProperty('--reveal', String(target))
      setReveal(target, open)
      if (!open) menu.hidden = true
      return
    }

    // Invert the active cubic easing curve from the current visual reveal value so
    // rapid mid-flight open/close reversals stay C0-continuous with zero jump.
    const clampedCurrent = Math.min(1, Math.max(0, revealValue.current))
    let timeline = open
      ? 1 - Math.cbrt(1 - clampedCurrent)
      : Math.cbrt(clampedCurrent)
    let last = performance.now()
    let frame = 0

    function step(now: number) {
      const dt = Math.min(48, Math.max(0, now - last))
      last = now

      if (open) {
        timeline = Math.min(1, timeline + dt / OPEN_DURATION)
        const inv = 1 - timeline
        revealValue.current = 1 - inv * inv * inv
      } else {
        timeline = Math.max(0, timeline - dt / CLOSE_DURATION)
        revealValue.current = timeline * timeline * timeline
      }

      const reveal = revealValue.current
      menu!.style.setProperty('--reveal', reveal.toFixed(4))
      setReveal(reveal, open)

      if ((open && timeline < 1) || (!open && timeline > 0)) {
        frame = requestAnimationFrame(step)
      } else if (!open) {
        menu!.hidden = true
      }
    }

    step(last)
    return () => cancelAnimationFrame(frame)
  }, [open, setReveal])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 1024px)')
    const close = () => setOpen(false)
    function onKey(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      close()
      toggle.current?.focus({ preventScroll: true })
    }
    function onFocus(event: FocusEvent) {
      if (event.target instanceof Node && event.target !== toggle.current && !layer.current?.contains(event.target)) {
        close()
      }
    }
    desktop.addEventListener('change', close)
    document.addEventListener('keydown', onKey)
    document.addEventListener('focusin', onFocus)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('focusin', onFocus)
    }
  }, [open, setOpen, toggle])

  const dividerIndex = items.length
  const utilityRowIndex = items.length + 1
  const loginIndex = items.length + 2
  const accountActive = pathname === '/account' || pathname.startsWith('/account/')

  return (
    <div ref={layer} id="mobile-menu" className="mobile-menu lg:hidden" hidden aria-hidden={!open}>
      <div
        className="mobile-shade"
        aria-hidden="true"
        onClick={() => {
          setOpen(false)
          toggle.current?.focus({ preventScroll: true })
        }}
      />
      <div className="mobile-panel">
        <div className="mobile-links">
          <canvas ref={canvas} aria-hidden="true" />
          {items.map(({ href, name, icon: Icon }, index) => {
            const active = pathname === href || pathname.startsWith(href + '/')
            return (
              <Link
                key={href}
                href={href}
                style={itemStyle(index)}
                onClick={() => setOpen(false)}
                aria-current={active ? 'page' : undefined}
                className="mobile-destination"
              >
                <Icon aria-hidden="true" />
                {name}
                {active ? (
                  <svg className="mobile-star" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path d="M10 0Q11 9 20 10Q11 11 10 20Q9 11 0 10Q9 9 10 0" />
                  </svg>
                ) : (
                  <ChevronRight aria-hidden="true" />
                )}
              </Link>
            )
          })}
          <div className="mobile-divider" style={itemStyle(dividerIndex)} aria-hidden="true" />
          <Link
            href={signedIn ? '/account' : '/auth/login?callbackUrl=/account'}
            style={itemStyle(utilityRowIndex)}
            onClick={() => setOpen(false)}
            aria-current={accountActive ? 'page' : undefined}
          >
            <User aria-hidden="true" /> My Account
          </Link>
          <Link
            href="/wishlist"
            style={itemStyle(utilityRowIndex)}
            onClick={() => setOpen(false)}
            aria-current={pathname === '/wishlist' ? 'page' : undefined}
          >
            <Heart aria-hidden="true" /> Wishlist {wishlistCount > 0 && <span>{wishlistCount}</span>}
          </Link>
          {!signedIn && (
            <Link
              href="/auth/login"
              style={itemStyle(loginIndex)}
              className="mobile-login"
              onClick={() => setOpen(false)}
            >
              Log in <ArrowRight aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}
