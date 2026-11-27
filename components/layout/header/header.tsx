'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import { ShoppingBag, User, Search, Menu, X, Heart } from 'lucide-react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/stores/cart-store'
import { useWishlistStore } from '@/stores/wishlist-store'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSession } from 'next-auth/react'
import { getOptimizedImageUrl } from '@/lib/utils/cloudinary-url'
import { mockProducts, type MockProduct } from '@/lib/products-mock'
import { getMockProducts } from '@/lib/products-store'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Brands', href: '/brands' },
  { name: 'Skin Concerns', href: '/concerns' },
  { name: 'Blog', href: '/blog' },
  { name: 'About', href: '/about' },
]

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { getTotalItems, openCart } = useCartStore()
  const { getTotalItems: getWishlistTotalItems } = useWishlistStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [hoveredNav, setHoveredNav] = useState<string | null>(null)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { scrollYProgress } = useScroll()
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  })
  const [catalog, setCatalog] = useState<MockProduct[]>(mockProducts)
  const [storeSettings, setStoreSettings] = useState({
    storeName: 'Castle of Princess',
  })

  useEffect(() => {
    const q = searchParams.get('search') || ''
    setSearchQuery(q)
  }, [searchParams])

  const [activeSuggestion, setActiveSuggestion] = useState(-1)
  const [isMounted, setIsMounted] = useState(false)
  const searchBoxRef = useRef<HTMLDivElement | null>(null)
  const totalItems = getTotalItems()
  const wishlistTotalItems = getWishlistTotalItems()
  const safeTotalItems = isMounted ? totalItems : 0
  const safeWishlistTotalItems = isMounted ? wishlistTotalItems : 0

  const { data: session, status } = useSession()
  const user = session?.user
  const role = (user as any)?.role

  const navItems = useMemo(() => {
    const items = [...navigation]
    if (status === 'authenticated' && role === 'admin') {
      items.push({ name: 'Dashboard', href: '/admin' })
    }
    return items
  }, [status, role])

  const suggestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return []

    const ranked = catalog
      .map((item) => {
        const name = item.name.toLowerCase()
        const brand = item.brand.toLowerCase()
        const exactStart = name.startsWith(query) ? 2 : 0
        const nameHit = name.includes(query) ? 1 : 0
        const brandHit = brand.includes(query) ? 1 : 0
        const score = exactStart + nameHit + brandHit
        return { item, score }
      })
      .filter((row) => row.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((row) => row.item)

    return ranked
  }, [catalog, searchQuery])

  const navigateToSearch = (query: string) => {
    const trimmed = query.trim()
    if (!trimmed) return
    setMobileMenuOpen(false)
    setShowSuggestions(false)
    setActiveSuggestion(-1)
    router.push(`/products?search=${encodeURIComponent(trimmed)}`)
  }

  useEffect(() => {
    setIsMounted(true)
    const loadLocalData = () => {
      setCatalog(getMockProducts())
      const savedStore = localStorage.getItem('cop_store_settings')
      if (savedStore) {
        try {
          setStoreSettings(JSON.parse(savedStore))
        } catch (e) {
          console.error('Error parsing store settings in header:', e)
        }
      }
    }

    loadLocalData()

    window.addEventListener('cop:syncComplete', loadLocalData)
    window.addEventListener('cop:storeSettingsUpdated', loadLocalData)
    return () => {
      window.removeEventListener('cop:syncComplete', loadLocalData)
      window.removeEventListener('cop:storeSettingsUpdated', loadLocalData)
    }
  }, [])

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node | null
      if (!target) return
      if (searchBoxRef.current && !searchBoxRef.current.contains(target)) {
        setShowSuggestions(false)
      }
    }

    window.addEventListener('mousedown', handlePointerDown)
    return () => window.removeEventListener('mousedown', handlePointerDown)
  }, [])

  useEffect(() => {
    if (activeSuggestion === -1) return
    if (activeSuggestion >= suggestions.length) {
      setActiveSuggestion(suggestions.length - 1)
    }
  }, [activeSuggestion, suggestions.length])

  return (
    <>
      <header className="relative lg:sticky lg:top-0 z-50 glass-dark border-b border-gold/15">
        <nav className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14 sm:h-16 lg:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="group flex items-center gap-2 sm:gap-2.5">
                <span className="relative h-8 w-8 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-xl shadow-[0_0_16px_rgba(212,175,55,0.28)] transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src="/icon-192.png"
                    alt="Castle of Princess emblem"
                    fill
                    sizes="40px"
                    className="object-contain"
                    priority
                  />
                </span>
                <span className="flex flex-col leading-none">
                  <span className="font-playfair text-lg sm:text-2xl md:text-[1.7rem] font-bold tracking-tight text-gradient-gold">
                    {storeSettings.storeName}
                  </span>
                  <span className="hidden sm:block mt-0.5 font-cinzel text-[8px] uppercase tracking-[0.38em] text-gold/65">
                    Seoul Curated Atelier
                  </span>
                </span>
              </Link>
            </div>

            {/* Desktop Navigation — Floating Luxury Glass Rail with Spring Morphing */}
            <div
              onMouseLeave={() => setHoveredNav(null)}
              className="hidden lg:flex items-center gap-0.5 rounded-full border border-white/[0.08] bg-white/[0.025] p-1 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(246,228,160,0.09),0_10px_28px_-14px_rgba(0,0,0,0.8)]"
            >
              {navItems.map((item) => {
                const isActive =
                  item.href === '/'
                    ? pathname === '/'
                    : pathname === item.href || pathname.startsWith(`${item.href}/`)
                const isHovered = hoveredNav === item.href

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onMouseEnter={() => setHoveredNav(item.href)}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-[0.03em] transition-colors duration-200 ${
                      isActive
                        ? 'text-gold-light'
                        : 'text-pearl/75 hover:text-pearl'
                    }`}
                  >
                    {/* Gliding soft frosted hover halo */}
                    {isHovered && !isActive && (
                      <motion.span
                        layoutId="header-nav-hover-halo"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-white/[0.06] border border-white/[0.08]"
                      />
                    )}

                    {/* Shared-element spring morphing champagne-gold active pill */}
                    {isActive && (
                      <>
                        <motion.span
                          layoutId="header-nav-active-pill"
                          transition={{
                            type: 'spring',
                            stiffness: 360,
                            damping: 30,
                            mass: 0.85,
                          }}
                          className="absolute inset-0 rounded-full border border-gold/40 bg-[linear-gradient(135deg,rgba(212,175,55,0.22)_0%,rgba(246,228,160,0.08)_55%,rgba(232,196,196,0.12)_100%)] shadow-[inset_0_1px_0_rgba(255,250,224,0.34),0_0_22px_-4px_rgba(212,175,55,0.45)]"
                        />
                        <motion.span
                          layoutId="header-nav-active-beam"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute -bottom-[1px] left-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-[linear-gradient(90deg,transparent,#f8e9ae,#d4af37,#f8e9ae,transparent)] shadow-[0_0_10px_rgba(212,175,55,0.95)]"
                        />
                      </>
                    )}

                    <span className="relative z-10">{item.name}</span>
                  </Link>
                )
              })}
            </div>

            {/* Desktop Actions */}
            <div className="hidden lg:flex items-center space-x-4">
              {status === 'authenticated' ? (
                <Link
                  href="/account"
                  className="p-2 text-gray-300 hover:text-gold transition-colors"
                  title="My Account"
                >
                  <User className="w-5 h-5" />
                </Link>
              ) : (
                <Link
                  href="/auth/login?callbackUrl=/account"
                  className="p-2 text-gray-300 hover:text-gold transition-colors"
                  title="Login"
                >
                  <User className="w-5 h-5" />
                </Link>
              )}

              <Link
                href="/wishlist"
                className="relative p-2 text-gray-300 hover:text-gold transition-colors"
              >
                <Heart className="w-5 h-5" />
                {safeWishlistTotalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {safeWishlistTotalItems}
                  </span>
                )}
              </Link>

              <button
                onClick={openCart}
                className="relative p-2 text-gray-300 hover:text-gold transition-colors"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {safeTotalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gold text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {safeTotalItems}
                  </span>
                )}
              </button>

              <div className="flex items-center min-w-[70px] justify-end">
                {status === 'unauthenticated' && (
                  <Link href="/auth/login">
                    <Button variant="gold" size="sm">
                      Login
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="flex lg:hidden items-center space-x-1.5 sm:space-x-3">
              <Link
                href="/wishlist"
                className="relative p-1.5 sm:p-2 text-gray-300 hover:text-gold"
                title="Wishlist"
              >
                <Heart className="w-5 h-5" />
                {safeWishlistTotalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gold text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {safeWishlistTotalItems}
                  </span>
                )}
              </Link>

              <button
                onClick={openCart}
                className="relative p-1.5 sm:p-2 text-gray-300 hover:text-gold"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                {safeTotalItems > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-gold text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {safeTotalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-1.5 sm:p-2 text-gray-300 hover:text-gold"
                aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                ) : (
                  <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
                )}
              </button>
            </div>
          </div>

          {/* Header Search Bar (only visible on the Home page) */}
          {pathname === '/' && (
            <div className="pb-3 sm:pb-4 relative max-w-xl mx-auto w-full" ref={searchBoxRef}>
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  navigateToSearch(searchQuery)
                  setShowSuggestions(false)
                }}
                className="relative"
              >
                <input
                  type="text"
                  inputMode="search"
                  value={searchQuery}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setActiveSuggestion(-1)
                    setShowSuggestions(true)
                  }}
                  placeholder="Search products..."
                  className="w-full h-9 sm:h-10 pl-4 pr-14 bg-black/50 border border-white/10 rounded-full focus:outline-none focus:border-gold transition-colors text-xs sm:text-sm text-white placeholder-gray-400"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('')
                      setShowSuggestions(false)
                    }}
                    className="absolute right-10 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gold transition-colors"
                    aria-label="Clear search input"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-gold transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>

              {/* Suggestions Dropdown */}
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%-0.25rem)] overflow-hidden rounded-2xl border border-white/10 bg-black/95 backdrop-blur-xl z-50 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
                  <div className="max-h-[300px] overflow-y-auto p-2">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={suggestion.slug}
                        type="button"
                        onMouseEnter={() => setActiveSuggestion(index)}
                        onClick={() => {
                          setSearchQuery('')
                          setShowSuggestions(false)
                          setMobileMenuOpen(false)
                          router.push(`/products/${suggestion.slug}`)
                        }}
                        className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors text-gray-200 hover:bg-white/[0.04]"
                      >
                        <span className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                          <Image
                            src={getOptimizedImageUrl(suggestion.image)}
                            alt={suggestion.name}
                            fill
                            className="object-cover opacity-95"
                            sizes="40px"
                            onError={(e) => {
                              const target = e.currentTarget as HTMLImageElement
                              if (target && !target.src.includes('Cleanser.jpg')) {
                                target.src = '/categories/Cleanser.jpg'
                              }
                            }}
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-medium">
                            {suggestion.name}
                          </span>
                          <span className="mt-1 block text-[10px] uppercase tracking-[0.24em] text-gold/70">
                            {suggestion.brand}
                          </span>
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="lg:hidden overflow-hidden glass-dark border-t border-gold/15"
            >
              <div className="px-4 py-4 space-y-1.5">
                {navItems.map((item, idx) => {
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname === item.href || pathname.startsWith(`${item.href}/`)
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.24, delay: idx * 0.035 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between rounded-xl px-3.5 py-2 text-sm font-medium transition-all ${
                          isActive
                            ? 'border border-gold/30 bg-gold/[0.12] text-gold-light shadow-[inset_0_1px_0_rgba(246,228,160,0.2)]'
                            : 'text-pearl/80 hover:bg-white/[0.05] hover:text-gold-light'
                        }`}
                      >
                        <span>{item.name}</span>
                        {isActive && (
                          <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.9)]" />
                        )}
                      </Link>
                    </motion.div>
                  )
                })}
                <div className="pt-3 mt-2 border-t border-white/10 flex flex-col gap-2 text-sm">
                  {status === 'authenticated' ? (
                    <Link
                      href="/account"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3.5 py-1.5 text-gray-300 hover:text-gold"
                    >
                      My Account
                    </Link>
                  ) : (
                    <Link
                      href="/auth/login?callbackUrl=/account"
                      onClick={() => setMobileMenuOpen(false)}
                      className="px-3.5 py-1.5 text-gray-300 hover:text-gold"
                    >
                      My Account
                    </Link>
                  )}
                  <Link
                    href="/wishlist"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-3.5 py-1.5 text-gray-300 hover:text-gold"
                  >
                    Wishlist
                  </Link>
                  {status !== 'authenticated' && (
                    <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                      <Button variant="gold" size="default" className="w-full mt-1">
                        Login
                      </Button>
                    </Link>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll-linked Liquid Champagne Hairline */}
        {!pathname?.startsWith('/admin') && (
          <motion.div
            style={{ scaleX: smoothScrollProgress, transformOrigin: 'left center' }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] bg-[linear-gradient(90deg,#b38728_0%,#f8e9ae_50%,#f2c6c2_100%)] opacity-85"
          />
        )}
      </header>
    </>
  )
}
