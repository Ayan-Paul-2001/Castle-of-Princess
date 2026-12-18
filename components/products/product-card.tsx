'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingBag, Star } from 'lucide-react'
import { formatPrice } from '@/lib/utils/cn'
import { useCartStore } from '@/stores/cart-store'
import { useWishlistStore } from '@/stores/wishlist-store'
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

  const title = brand && name.startsWith(brand + ' ') ? name.slice(brand.length + 1) : name

  return (
    <article className="shop-product group relative flex flex-col h-full">
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-stone-900">
        <Image src={imgSrc} alt="" fill quality={90}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={() => setImgSrc('/categories/Cleanser.jpg')} />
        {(discount > 0 || featured || trending) && (
          <span className="absolute top-3 left-2 sm:left-3 rounded-full bg-[#1c140ded] px-2.5 py-1 text-[11px] font-semibold text-[var(--champagne)]">
            {onSale && discount > 0 ? '-' + discount + '%' : featured ? 'Featured' : 'Trending'}
          </span>
        )}
        <button type="button" className="absolute z-10 top-1 right-1 sm:top-2 sm:right-2 grid place-items-center w-11 h-11 text-stone-900"
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={inWishlist} onClick={handleToggleWishlist}>
          <span className="rounded-full bg-white/90 p-2 transition-colors hover:bg-[var(--champagne)]">
            <Heart size={18} fill={inWishlist ? 'currentColor' : 'none'} strokeWidth={1.6} />
          </span>
        </button>
      </div>
      <div className="flex flex-col flex-1 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-1 text-xs text-[var(--champagne)]">
          <span className="font-semibold tracking-wider uppercase">{brand}</span>
          {reviewCount > 0 && (
            <span className="inline-flex items-center gap-1 text-stone-200">
              <Star size={13} fill="currentColor" className="text-[var(--champagne)]" />
              {rating.toFixed(1)} <span className="text-stone-400">({reviewCount})</span>
            </span>
          )}
        </div>
        <h3 className="mt-1.5 mb-3 font-medium text-sm sm:text-base leading-snug text-[var(--cream)]">
          <Link href={'/products/' + slug} aria-label={name}
            className="after:absolute after:inset-0 after:rounded-2xl focus-visible:after:outline focus-visible:after:outline-2 group-hover:text-[var(--champagne)] transition-colors">
            {title}
          </Link>
        </h3>
        <div className="flex flex-wrap items-center gap-x-2 mt-auto text-sm sm:text-base font-semibold tabular-nums">
          <span>{formatPrice(salePrice || price)}</span>
          {salePrice && <del className="text-xs text-stone-400">{formatPrice(price)}</del>}
          {stock > 0 && stock <= 5 && <span className="text-xs text-[var(--champagne)]">Only {stock} left</span>}
        </div>
        <button type="button" onClick={handleAddToCart} disabled={stock <= 0}
          className="relative z-10 mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#ebc98b70] text-[var(--champagne)] transition-colors hover:bg-[var(--champagne)] hover:text-stone-950 disabled:opacity-50 text-sm font-medium">
          <ShoppingBag size={16} />
          {stock > 0 ? 'Add to cart' : 'Sold out'}
        </button>
      </div>
    </article>
  )
}
