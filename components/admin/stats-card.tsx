import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatPrice } from '@/lib/utils/cn'

interface StatsCardProps {
  title: string
  value: string | number
  change?: number
  icon: React.ReactNode
  format?: 'number' | 'currency' | 'percentage'
}

export default function StatsCard({ title, value, change, icon, format = 'number' }: StatsCardProps) {
  const displayValue =
    format === 'currency' && typeof value === 'number'
      ? formatPrice(value)
      : format === 'percentage'
      ? `${value}%`
      : value

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="luxury-card rounded-2xl p-4 sm:p-6 hover:-translate-y-0.5"
    >
      <div className="flex items-start justify-between mb-3 sm:mb-4">
        <div className="p-2.5 sm:p-3 rounded-xl border border-gold/25 bg-gold/10 text-gold shadow-[inset_0_1px_0_rgba(255,248,220,0.2)]">
          {icon}
        </div>
        {change !== undefined && (
          <div
            className={`tabular-price inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ${
              change >= 0
                ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                : 'bg-red-500/10 text-red-300 border border-red-500/20'
            }`}
          >
            {change >= 0 ? (
              <TrendingUp className="w-3.5 h-3.5" />
            ) : (
              <TrendingDown className="w-3.5 h-3.5" />
            )}
            <span>{Math.abs(change)}%</span>
          </div>
        )}
      </div>
      <h3 className="tabular-price font-playfair text-2xl sm:text-3xl font-bold text-pearl mb-1">
        {displayValue}
      </h3>
      <p className="font-cinzel text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-gray-400">
        {title}
      </p>
    </motion.div>
  )
}
