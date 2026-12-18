import { useCallback, useEffect, useRef } from 'react'
import type { NavigationGlowHandle } from './navigation-glow'

type GlowModule = typeof import('./navigation-glow')

let cachedModule: GlowModule | null = null
let modulePromise: Promise<GlowModule> | null = null

function preloadGlowModule() {
  if (cachedModule) return Promise.resolve(cachedModule)
  if (!modulePromise) {
    modulePromise = import('./navigation-glow')
      .then((mod) => {
        cachedModule = mod
        return mod
      })
      .catch((error) => {
        modulePromise = null
        throw error
      })
  }
  return modulePromise
}

export function useNavigationGlow(mobile: boolean, active = true) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const glow = useRef<NavigationGlowHandle | undefined>(undefined)
  const latestReveal = useRef<{ value: number; opening: boolean }>({ value: mobile ? 0 : 1, opening: true })
  const mediaMatches = useRef(false)
  const mounted = useRef(false)

  const mountGlow = useCallback(() => {
    const element = canvas.current
    if (!element || !mediaMatches.current || glow.current) return

    const attach = (mod: GlowModule) => {
      if (!mounted.current || !mediaMatches.current || glow.current) return
      const handle = mod.attachGlow(element, mobile)
      if (!handle) return
      glow.current = handle
      if (mobile) {
        handle.setReveal(latestReveal.current.value, latestReveal.current.opening)
      }
    }

    if (cachedModule) {
      attach(cachedModule)
      return
    }
    preloadGlowModule().then(attach).catch(() => {
      /* The static gold highlight remains available. */
    })
  }, [mobile])

  useEffect(() => {
    mounted.current = true
    const element = canvas.current
    if (!element) return
    const width = mobile ? 'width < 1024px' : 'width >= 1024px'
    const media = window.matchMedia(`(${width}) and (prefers-reduced-motion: no-preference)`)

    // Desktop attaches lazily on intersection; mobile preloads the module so first tap is instant.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      mountGlow()
    })

    function update() {
      mediaMatches.current = media.matches
      observer.disconnect()
      glow.current?.dispose()
      glow.current = undefined
      if (!media.matches || !element) return
      if (mobile) {
        // Preload Three.js glow module without allocating a WebGL context until opened.
        preloadGlowModule().catch(() => {})
      } else {
        observer.observe(element)
      }
    }

    update()
    media.addEventListener('change', update)
    return () => {
      mounted.current = false
      media.removeEventListener('change', update)
      observer.disconnect()
      glow.current?.dispose()
      glow.current = undefined
    }
  }, [mobile, mountGlow])

  useEffect(() => {
    if (mobile && active) {
      mountGlow()
    }
  }, [mobile, active, mountGlow])

  const setReveal = useCallback((value: number, opening = true) => {
    latestReveal.current = { value, opening }
    if (mobile && (value > 0 || opening) && !glow.current) {
      mountGlow()
    }
    glow.current?.setReveal(value, opening)
  }, [mobile, mountGlow])

  return { canvas, glow, setReveal }
}
