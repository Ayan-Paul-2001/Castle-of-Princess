'use client'

type AdminPanelProps = {
  title?: string
  description?: string
  action?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export default function AdminPanel({
  title,
  description,
  action,
  children,
  className = '',
}: AdminPanelProps) {
  return (
    <section className={`luxury-card min-w-0 overflow-hidden rounded-2xl p-4 sm:p-6 ${className}`}>
      {(title || action) && (
        <div className="mb-4 sm:mb-5 flex flex-col gap-3 sm:gap-4 border-b border-white/[0.08] pb-4 sm:pb-5 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            {title && <h2 className="font-playfair text-lg sm:text-xl font-semibold text-pearl">{title}</h2>}
            {description && <p className="mt-1 sm:mt-1.5 text-xs sm:text-sm text-gray-400">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  )
}
