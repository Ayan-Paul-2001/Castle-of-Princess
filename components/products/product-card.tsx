'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart, Eye } from 'lucide-react'
import { formatPrice } from '@/lib/utils/cn'
import { useCartStore } from '@/stores/cart-store'
import { useWishlistStore } from '@/stores/wishlist-store'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { getOptimizedImageUrl } from '@/lib/utils/cloudinary-url'

interface ProductCardProps {
  id: string
  productId: string
  name: string
  slug: string
  image: string
  brand?: string
  price: number
  salePrice?: number
  rating?: number
  reviewCount?: number
  featured?: boolean
  trending?: boolean
  onSale?: boolean
  stock?: number
}

export default function ProductCard({
  id,
  productId,
  name,
  slug,
  image,
  brand,
  price,
  salePrice,
  rating = 0,
  reviewCount = 0,
  featured,
  trending,
  onSale,
  stock = 10,
}: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [imgSrc, setImgSrc] = useState<string>(() => getOptimizedImageUrl(image))
  const { addItem, openCart } = useCartStore()
  const { isInWishlist, toggleItem } = useWishlistStore()
  const inWishlist = isMounted ? isInWishlist(productId) : false

  useEffect(() => {
    setIsMounted(true)
  }, [])

  useEffect(() => {
    setImgSrc(getOptimizedImageUrl(image))
  }, [image])

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addItem({
      id: `${productId}-${Date.now()}`,
      productId,
      name,
      image: imgSrc,
      price,
      salePrice,
      quantity: 1,
    })
    openCart()
  }

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const wishlistItem = { id, productId, slug, name, image: imgSrc, price, salePrice }
    const exists = isInWishlist(productId)

    toggleItem(wishlistItem)
    toast.success(exists ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const discount = salePrice
    ? Math.round(((price - salePrice) / price) * 100)
    : 0

  return (
    <div
      className="group relative h-full transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href={`/products/${slug}`} className="block h-full">
        <div className="luxury-card flex h-full flex-col overflow-hidden rounded-2xl hover:-translate-y-1">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#14131a] to-[#07070a]">
            <Image
              src={imgSrc}
              alt={name}
              fill
              quality={90}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
              onError={() => {
                if (imgSrc !== '/categories/Cleanser.jpg' && imgSrc !== '/placeholder.jpg') {
                  setImgSrc('/categories/Cleanser.jpg')
                }
              }}
            />

            {/* Reflection Effect */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-40 group-hover:opacity-80 transition-opacity duration-500" />

            {/* Badges */}
            <div className="absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1 sm:gap-1.5">
              {onSale && discount > 0 && (
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-0.5 bg-gradient-to-r from-rose-dark/90 to-red-500/90 backdrop-blur-md text-white text-[9px] sm:text-[10px] font-semibold tracking-wider uppercase rounded-full shadow-sm">
                  -{discount}%
                </span>
              )}
              {featured && (
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-0.5 bg-black/65 border border-gold/45 backdrop-blur-md text-gold-light text-[9px] sm:text-[10px] font-cinzel tracking-[0.14em] uppercase rounded-full">
                  Featured
                </span>
              )}
              {trending && !featured && (
                <span className="px-2 py-0.5 sm:px-2.5 sm:py-0.5 bg-black/60 border border-white/20 backdrop-blur-md text-pearl text-[9px] sm:text-[10px] font-cinzel tracking-[0.14em] uppercase rounded-full">
                  Trending
                </span>
              )}
            </div>

            <div
              className={`absolute top-2 right-2 sm:top-3 sm:right-3 flex flex-col gap-1.5 transition-all duration-300 ${
                isHovered
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-100 translate-x-0 md:opacity-0 md:translate-x-2'
              }`}
            >
              <button
                onClick={handleToggleWishlist}
                className={`p-1.5 sm:p-2 rounded-full backdrop-blur-xl transition-all duration-300 hover:scale-110 ${
                  inWishlist
                    ? 'bg-red-500/90 text-white shadow-md'
                    : 'bg-black/50 text-pearl hover:bg-gold hover:text-black border border-white/15'
                }`}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <Heart className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${inWishlist ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Desktop Quick Add Pill on Hover */}
            <div className="pointer-events-none absolute inset-x-3 bottom-3 hidden sm:flex justify-center opacity-0 translate-y-2 transition-all duration-300 group-hover:pointer-events-auto group-hover:opacity-100 group-hover:translate-y-0">
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={stock <= 0}
                className="btn-luxury-sheen flex w-full items-center justify-center gap-1.5 rounded-full bg-[linear-gradient(125deg,#c99c28_0%,#f6e4a0_45%,#d4af37_80%,#faeec4_100%)] py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#09080c] shadow-[0_10px_24px_-6px_rgba(212,175,55,0.65)] transition-transform active:scale-[0.98] disabled:opacity-50"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                {stock > 0 ? 'Quick Add' : 'Sold Out'}
              </button>
            </div>

            {stock <= 5 && stock > 0 && (
              <div className="absolute bottom-2 left-2 sm:group-hover:opacity-0 transition-opacity">
                <span className="px-2 py-0.5 bg-amber-500/90 backdrop-blur-sm text-black text-[9px] sm:text-[10px] font-semibold rounded-full">
                  Only {stock} left
                </span>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="flex flex-1 flex-col p-2.5 sm:p-4">
            <p className="font-cinzel text-[9px] sm:text-[10px] text-gold/85 uppercase tracking-[0.22em] mb-1 truncate">
              {brand || 'K-Beauty Atelier'}
            </p>
            <h3 className="mb-1.5 sm:mb-2 min-h-[2.1rem] sm:min-h-[2.75rem] font-playfair font-semibold text-pearl text-xs sm:text-[15px] leading-snug line-clamp-2 transition-colors group-hover:text-gold-light">
              {name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 sm:gap-1.5 mb-1.5 sm:mb-2.5">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-gold text-[10px] sm:text-xs">
                    {i < Math.floor(rating) ? '★' : '☆'}
                  </span>
                ))}
              </div>
              <span className="tabular-price text-[10px] sm:text-[11px] text-gray-500">({reviewCount})</span>
            </div>

            {/* Price */}
            <div className="mt-auto flex items-baseline gap-1.5 sm:gap-2.5 pt-1 border-t border-white/[0.06] flex-wrap">
              {salePrice ? (
                <>
                  <span className="tabular-price text-gold-light font-semibold text-xs sm:text-base md:text-[17px]">
                    {formatPrice(salePrice)}
                  </span>
                  <span className="tabular-price text-gray-500 text-[10px] sm:text-xs line-through">
                    {formatPrice(price)}
                  </span>
                </>
              ) : (
                <span className="tabular-price text-pearl font-semibold text-xs sm:text-base md:text-[17px]">
                  {formatPrice(price)}
                </span>
              )}
            </div>

            {/* Add to Cart Button (Mobile Only, Compact) */}
            <div className="mt-2.5 block sm:hidden">
              <Button
                variant="gold"
                size="sm"
                className="w-full h-7 px-2 text-[10px] uppercase tracking-[0.12em] rounded-full"
                onClick={handleAddToCart}
                disabled={stock <= 0}
              >
                <ShoppingCart className="w-3 h-3 mr-1" />
                {stock > 0 ? 'Add to Cart' : 'Sold Out'}
              </Button>
            </div>
          </div>
        </div>
      </Link>
    </div>
  )
}
