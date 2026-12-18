'use client'

import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import {
  BookOpen, Droplets, Heart, House, Info, LayoutDashboard, Search, ShoppingBag, Store, Tags, User, X,
} from 'lucide-react'
import { MobileMenu } from './mobile-menu'
import { useNavigationGlow } from './use-navigation-glow'
import { useCartStore } from '@/stores/cart-store'
import { useWishlistStore } from '@/stores/wishlist-store'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useSession } from 'next-auth/react'
import { getOptimizedImageUrl } from '@/lib/utils/cloudinary-url'
import { mockProducts, type MockProduct } from '@/lib/products-mock'
import { getMockProducts } from '@/lib/products-store'

const navigation = [
  { name: 'Home', icon: House, href: '/' },
  { name: 'Shop', icon: Store, href: '/products' },
  { name: 'Brands', icon: Tags, href: '/brands' },
  { name: 'Skin Concerns', icon: Droplets, href: '/concerns' },
  { name: 'Blog', icon: BookOpen, href: '/blog' },
  { name: 'About Us', icon: Info, href: '/about' },
]

export default function Header() {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const { getTotalItems, openCart } = useCartStore()
  const { getTotalItems: getWishlistTotalItems } = useWishlistStore()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const menuToggle = useRef<HTMLButtonElement>(null)
  const { canvas } = useNavigationGlow(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const searchToggle = useRef<HTMLButtonElement>(null)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [catalog, setCatalog] = useState<MockProduct[]>(mockProducts)
  const [storeSettings, setStoreSettings] = useState({
    storeName: 'Castle of Princess',
  })

  useEffect(() => {
    const q = searchParams.get('search') || ''
    setSearchQuery(q)
    setSearchOpen(false)
    setMobileMenuOpen(false)
  }, [searchParams, pathname])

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
      items.push({ name: 'Dashboard', icon: LayoutDashboard, href: '/admin' })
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
    setSearchOpen(false)
    setMobileMenuOpen(false)
    setShowSuggestions(false)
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
      if (searchBoxRef.current && !searchBoxRef.current.contains(target) && !searchToggle.current?.contains(target)) {
        setShowSuggestions(false)
        setSearchOpen(false)
      }
    }

    window.addEventListener('mousedown', handlePointerDown)
    return () => window.removeEventListener('mousedown', handlePointerDown)
  }, [])

  return (
    <>
      <header className="shop-header relative lg:sticky lg:top-0 z-50">
        <nav className="shop-width" aria-label="Main navigation">
          <div className="shop-nav">
            <Link href="/" className="shop-wordmark" onClick={() => setMobileMenuOpen(false)}>
              <svg viewBox="0 0 48 44" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 33 3 12l12 13L24 5l9 20 12-13-5 21Q24 29 8 33ZM9 37Q24 33 39 37M12 41Q24 38 36 41" />
                <path d="m8 32 3-17 9 15M40 32l-3-17-9 15M24 16l-3 7 3 5 3-5Z" />
                <g fill="currentColor" stroke="none">
                  <circle cx="24" cy="2.5" r="2.3"/><circle cx="2.5" cy="10" r="2"/><circle cx="45.5" cy="10" r="2"/>
                </g>
              </svg>
              {storeSettings.storeName}
            </Link>
            <div className="hidden lg:flex shop-links">
              <canvas ref={canvas} aria-hidden="true" />
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}
                  aria-current={pathname === item.href || pathname.startsWith(item.href + '/') ? 'page' : undefined}>
                  {item.name}
                </Link>
              ))}
            </div>
            <div className="shop-tools">
              <button type="button" ref={searchToggle} aria-label="Search products" aria-expanded={searchOpen}
                onClick={() => { setSearchOpen(!searchOpen); setMobileMenuOpen(false) }}>
                {searchOpen ? <X /> : <Search />}
              </button>
              <Link href={user ? '/account' : '/auth/login?callbackUrl=/account'} className="hidden lg:grid" aria-label={user ? 'My account' : 'Log in'}>
                <User />
              </Link>
              <Link href="/wishlist" onClick={() => setMobileMenuOpen(false)} aria-label={'Wishlist, ' + safeWishlistTotalItems + ' items'} className="hidden sm:grid">
                <Heart />
                {safeWishlistTotalItems > 0 && <span>{safeWishlistTotalItems}</span>}
              </Link>
              <button type="button" onClick={() => { setMobileMenuOpen(false); openCart() }} aria-label={'Shopping cart, ' + safeTotalItems + ' items'}>
                <ShoppingBag />
                <span>{safeTotalItems}</span>
              </button>
              <button className="menu-toggle lg:hidden" type="button" ref={menuToggle}
                aria-controls="mobile-menu" aria-expanded={mobileMenuOpen}
                onClick={() => { setMobileMenuOpen(!mobileMenuOpen); setSearchOpen(false) }}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}>
                <svg viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeLinecap="round" aria-hidden="true">
                  <path d="M3 6h18" /><path d="M3 12h18" /><path d="M3 18h18" />
                </svg>
              </button>
            </div>
          </div>
          {searchOpen && (
            <div className="shop-search" ref={searchBoxRef} onKeyDown={(event) => {
              if (event.key === 'Escape') {
                setSearchOpen(false)
                searchToggle.current?.focus()
              }
            }}>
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
                  autoFocus
                  aria-label="Product or brand name"
                  inputMode="search"
                  value={searchQuery}
                  onFocus={() => setShowSuggestions(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setShowSuggestions(true)
                  }}
                  placeholder="Search products and brands"
                  className="w-full h-12 pl-4 pr-14 bg-black/50 border border-white/10 rounded-full focus:outline-none focus:border-gold transition-colors text-xs sm:text-sm text-white placeholder-gray-400"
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
                    {suggestions.map((suggestion) => (
                      <button
                        key={suggestion.slug}
                        type="button"
                        onClick={() => {
                          setSearchQuery('')
                          setShowSuggestions(false)
                          setMobileMenuOpen(false)
                          setSearchOpen(false)
                          router.push(`/products/${suggestion.slug}`)
                        }}
                        className="flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left transition-colors text-gray-200 hover:bg-white/[0.04]"
                      >
                        <span className="relative h-10 w-10 flex-shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                          <Image
                            src={getOptimizedImageUrl(suggestion.image)}
                            alt=""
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
          <MobileMenu items={navItems} pathname={pathname} signedIn={status === 'authenticated'}
            wishlistCount={safeWishlistTotalItems} open={mobileMenuOpen} setOpen={setMobileMenuOpen}
            toggle={menuToggle} />
        </nav>
      </header>
    </>
  )
}
