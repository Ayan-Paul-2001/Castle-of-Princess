'use client'

import { ReactNode, useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const shouldReduceMotion = useReducedMotion()
  const [routePulseKey, setRoutePulseKey] = useState(0)

  useEffect(() => {
    setRoutePulseKey((prev) => prev + 1)
  }, [pathname])

  return (
    <>
      {/* Liquid-gold top route transition sheen */}
      {!shouldReduceMotion && routePulseKey > 0 && (
        <AnimatePresence mode="wait">
          <motion.div
            key={`route-sweep-${routePulseKey}`}
            initial={{ scaleX: 0, opacity: 0.95 }}
            animate={{ scaleX: 1, opacity: [0.95, 1, 0] }}
            transition={{ duration: 0.65, ease: LUXURY_EASE }}
            style={{ transformOrigin: 'left center' }}
            className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-[linear-gradient(90deg,transparent_0%,#c99c28_20%,#f8e9ae_55%,#f2c6c2_85%,transparent_100%)] shadow-[0_0_12px_rgba(212,175,55,0.85)]"
          />
        </AnimatePresence>
      )}

      {/* Smooth editorial content entrance on route shift */}
      <motion.div
        key={pathname}
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 12, filter: 'blur(4px)' }
        }
        animate={
          shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, filter: 'blur(0px)' }
        }
        transition={{
          duration: 0.42,
          ease: LUXURY_EASE,
        }}
        className="min-h-screen will-change-transform"
      >
        {children}
      </motion.div>
    </>
  )
}
