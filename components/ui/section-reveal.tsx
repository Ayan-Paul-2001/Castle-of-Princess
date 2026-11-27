'use client'

import { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'

const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

type SectionRevealProps = {
  children: ReactNode
  className?: string
  showDivider?: boolean
  delay?: number
}

export default function SectionReveal({
  children,
  className,
  showDivider = false,
  delay = 0,
}: SectionRevealProps) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <div className={cn('relative', className)}>
      {showDivider && (
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial={shouldReduceMotion ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: LUXURY_EASE }}
            style={{ transformOrigin: 'center' }}
            className="divider-gold"
          />
        </div>
      )}

      <motion.div
        initial={
          shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 24, scale: 0.99 }
        }
        whileInView={
          shouldReduceMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      >
        {children}
      </motion.div>
    </div>
  )
}
