'use client'

import AdminSidebar from '@/components/admin/admin-sidebar'
import { Menu } from 'lucide-react'
import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/auth/login?callbackUrl=/admin')
    } else if (status === 'authenticated' && (session?.user as any)?.role !== 'admin') {
      router.replace('/')
    }
  }, [status, session, router])

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <span className="text-gold tracking-[0.2em] uppercase text-sm">Verifying access...</span>
      </div>
    )
  }

  if (status === 'unauthenticated' || (session?.user as any)?.role !== 'admin') {
    return null
  }

  return (
    <div className="min-h-screen bg-black">
      <AdminSidebar
        collapsed={collapsed}
        onCollapsedChange={setCollapsed}
        mobileOpen={mobileOpen}
        onMobileOpenChange={setMobileOpen}
      />

      <div
        className={`min-h-screen transition-all duration-300 ${
          collapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        <div className="sticky top-0 z-30 border-b border-white/10 bg-black/80 backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-[1600px] items-center justify-between px-3.5 py-2.5">
            <button
              type="button"
              aria-label="Open sidebar"
              onClick={() => setMobileOpen(true)}
              className="glass flex h-9 w-9 items-center justify-center rounded-full text-white transition hover:border-gold/40 hover:text-gold"
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-cormorant text-xs uppercase tracking-[0.28em] text-gold/80">
              Admin Panel
            </span>
            <div className="h-9 w-9" />
          </div>
        </div>

        <main className="min-h-screen px-3.5 py-4 sm:px-6 sm:py-6 lg:p-8">
          <div className="mx-auto max-w-[1600px]">{children}</div>
        </main>
      </div>
    </div>
  )
}
