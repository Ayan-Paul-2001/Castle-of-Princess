'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Facebook, Twitter, ShieldCheck, Truck, Sparkles, CreditCard } from 'lucide-react'

const footerLinks = {
  shop: [
    { name: 'All Products', href: '/products' },
    { name: 'Featured Products', href: '/products?featured=true' },
    { name: 'Best Sellers', href: '/products?sort=best-selling' },
    { name: 'Skin Concerns', href: '/concerns' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Brands', href: '/brands' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ],
  support: [
    { name: 'Help Center', href: '/help' },
    { name: 'Shipping Info', href: '/shipping' },
    { name: 'Return Policy', href: '/returns' },
    { name: 'Track Order', href: '/account/orders' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
  ],
}

export default function Footer() {
  const [storeSettings, setStoreSettings] = useState({
    storeName: 'Castle of Princess',
  })

  const [brandSettings, setBrandSettings] = useState({
    metaDescription: 'Your destination for premium Korean skincare and cosmetics. Discover authentic K-beauty products that transform your skincare routine.',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  })

  useEffect(() => {
    const loadLocalData = () => {
      const savedStore = localStorage.getItem('cop_store_settings')
      const savedBrand = localStorage.getItem('cop_brand_settings')
      if (savedStore) {
        try {
          setStoreSettings(current => ({ ...current, ...JSON.parse(savedStore) }))
        } catch (e) {
          console.error('Error parsing store settings in footer:', e)
        }
      }
      if (savedBrand) {
        try {
          setBrandSettings(current => ({ ...current, ...JSON.parse(savedBrand) }))
        } catch (e) {
          console.error('Error parsing brand settings in footer:', e)
        }
      }
    }

    loadLocalData()

    window.addEventListener('cop:syncComplete', loadLocalData)
    window.addEventListener('cop:storeSettingsUpdated', loadLocalData)
    window.addEventListener('cop:brandSettingsUpdated', loadLocalData)
    return () => {
      window.removeEventListener('cop:syncComplete', loadLocalData)
      window.removeEventListener('cop:storeSettingsUpdated', loadLocalData)
      window.removeEventListener('cop:brandSettingsUpdated', loadLocalData)
    }
  }, [])
  return (
    <footer className="relative bg-[#060609] overflow-hidden">
      <div className="divider-gold" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.09),transparent_70%)]" />

      {/* Subtle Trust Strip */}
      <div className="relative border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            <div className="flex items-center gap-2.5 text-xs text-pearl/80">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              <span className="leading-tight">
                <span className="block font-medium text-white">100% Authentic</span>
                <span className="text-[10px] text-gray-400">Direct Seoul Sourcing</span>
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-pearl/80">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                <Truck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              <span className="leading-tight">
                <span className="block font-medium text-white">Express Delivery</span>
                <span className="text-[10px] text-gray-400">Free Over ৳2,000</span>
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-pearl/80">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                <CreditCard className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              <span className="leading-tight">
                <span className="block font-medium text-white">Flexible Pay</span>
                <span className="text-[10px] text-gray-400">COD · bKash · Nagad</span>
              </span>
            </div>
            <div className="flex items-center gap-2.5 text-xs text-pearl/80">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/25 bg-gold/10 text-gold">
                <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </span>
              <span className="leading-tight">
                <span className="block font-medium text-white">Curated Rituals</span>
                <span className="text-[10px] text-gray-400">Derm-Loved K-Beauty</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-14">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-10">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="relative h-9 w-9 sm:h-11 sm:w-11 shrink-0 overflow-hidden rounded-xl shadow-[0_0_18px_rgba(212,175,55,0.25)]">
                <Image
                  src="/icon-192.png"
                  alt="Castle of Princess emblem"
                  fill
                  sizes="44px"
                  className="object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-playfair text-xl sm:text-3xl font-bold text-gradient-gold">
                  {storeSettings.storeName}
                </span>
                <span className="mt-1 font-cinzel text-[8px] sm:text-[9px] uppercase tracking-[0.34em] text-gold/70">
                  Luxury Korean Skincare House
                </span>
              </span>
            </Link>
            <p className="mt-3 sm:mt-4 font-lora text-xs sm:text-sm leading-relaxed text-gray-400 max-w-md">
              {brandSettings.metaDescription}
            </p>
            <div className="mt-4 sm:mt-6 flex space-x-2.5">
              <a
                href={brandSettings.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 glass rounded-full text-gray-400 hover:text-gold hover:border-gold/40 transition-all"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href={brandSettings.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 glass rounded-full text-gray-400 hover:text-gold hover:border-gold/40 transition-all"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 glass rounded-full text-gray-400 hover:text-gold hover:border-gold/40 transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h3 className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.24em] font-semibold text-gold/90 mb-3 sm:mb-4">
              Shop
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gold-light transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.24em] font-semibold text-gold/90 mb-3 sm:mb-4">
              House
            </h3>
            <ul className="space-y-2 sm:space-y-2.5 text-xs sm:text-sm">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gold-light transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="font-cinzel text-[11px] sm:text-xs uppercase tracking-[0.24em] font-semibold text-gold/90 mb-3 sm:mb-4">
              Concierge
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 sm:block sm:space-y-2.5 text-xs sm:text-sm">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-gold-light transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 sm:mt-12 pt-5 sm:pt-7 border-t border-white/[0.08]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-center md:text-left">
            <p className="text-gray-500 text-xs sm:text-sm">
              © {new Date().getFullYear()} {storeSettings.storeName}. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5">
              {footerLinks.legal.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-gray-500 text-xs sm:text-sm hover:text-gold-light transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
