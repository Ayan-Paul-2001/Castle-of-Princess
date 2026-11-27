'use client'

import { motion } from 'framer-motion'

type AdminPageHeaderProps = {
  eyebrow?: string
  title: string
  description: string
  action?: React.ReactNode
}

export default function AdminPageHeader({
  eyebrow,
  title,
  description,
  action,
}: AdminPageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-5 sm:mb-8 flex flex-col gap-3.5 sm:gap-5 lg:flex-row lg:items-end lg:justify-between"
    >
      <div>
        {eyebrow && (
          <p className="inline-flex items-center gap-2 font-cinzel text-[10px] sm:text-xs uppercase tracking-[0.28em] text-gold/85">
            <span className="h-px w-4 bg-gold/50" />
            {eyebrow}
          </p>
        )}
        <h1 className="mt-1.5 sm:mt-2.5 font-playfair text-2xl sm:text-3xl lg:text-4xl font-bold text-gradient-gold">
          {title}
        </h1>
        <p className="mt-1.5 sm:mt-2.5 max-w-3xl text-xs sm:text-sm text-gray-400">{description}</p>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </motion.div>
  )
}
