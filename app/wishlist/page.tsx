'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Heart, ShoppingBag, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/button'
import { useCartStore } from '@/stores/cart-store'
import { useWishlistStore } from '@/stores/wishlist-store'
import { formatPrice } from '@/lib/utils/cn'
import { getOptimizedImageUrl } from '@/lib/utils/cloudinary-url'

export default function WishlistPage() {
  const { items, clearWishlist, removeItem } = useWishlistStore()
  const { addItem, openCart } = useCartStore()

  const handleMoveToCart = (item: (typeof items)[number]) => {
    addItem({
      id: `${item.productId}-${Date.now()}`,
      productId: item.productId,
      name: item.name,
      image: item.image,
      price: item.price,
      salePrice: item.salePrice,
      quantity: 1,
    })
    removeItem(item.productId)
    openCart()
    toast.success('Moved to cart')
  }

  const handleRemove = (productId: string) => {
    removeItem(productId)
    toast.success('Removed from wishlist')
  }

  const handleClearWishlist = () => {
    clearWishlist()
    toast.success('Wishlist cleared')
  }

  return (
    <div className="min-h-screen silk-overlay px-4 py-6 sm:py-14 overflow-x-clip">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl sm:rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.16),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-[1px]"
        >
          <div className="rounded-[calc(1rem-1px)] sm:rounded-[calc(2rem-1px)] bg-black/75 p-5 sm:p-8 md:p-11">
            <div className="flex flex-col gap-4 sm:gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/25 bg-gold/10 px-3 py-1 text-[10px] sm:px-4 sm:py-1.5 sm:text-xs uppercase tracking-[0.26em] text-gold">
                  <Heart className="h-3.5 w-3.5" />
                  Saved Items
                </span>
                <h1 className="mt-3 sm:mt-5 font-playfair text-2xl sm:text-4xl font-bold text-white md:text-5xl">
                  Your Wishlist
                </h1>
                <p className="mt-2 sm:mt-4 max-w-3xl text-xs sm:text-base leading-relaxed text-gray-300">
                  Save your favorite skincare picks and come back when you&apos;re ready to add
                  them to cart.
                </p>
              </div>

              {items.length > 0 && (
                <Button variant="outline" size="sm" onClick={handleClearWishlist} className="w-fit">
                  Clear Wishlist
                </Button>
              )}
            </div>
          </div>
        </motion.div>

        {items.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="glass mt-6 sm:mt-10 rounded-2xl sm:rounded-[2rem] p-6 sm:p-10 text-center"
          >
            <div className="mx-auto flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-gold/20 bg-gold/10 text-gold">
              <Heart className="h-5 w-5 sm:h-6 sm:w-6" />
            </div>
            <h2 className="mt-4 sm:mt-6 font-playfair text-2xl sm:text-4xl text-white">Your wishlist is empty</h2>
            <p className="mx-auto mt-2.5 sm:mt-4 max-w-2xl text-xs sm:text-base text-gray-400">
              Start saving premium Korean skincare products so you can revisit them anytime.
            </p>
            <Link
              href="/products"
              className="mt-5 sm:mt-8 inline-flex h-9 sm:h-11 items-center gap-1.5 rounded-full bg-gradient-to-r from-gold via-gold-light to-gold px-5 sm:px-7 text-xs sm:text-sm font-semibold text-black transition-opacity hover:opacity-90"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        ) : (
          <div className="mt-6 sm:mt-10 grid gap-4 sm:gap-6 lg:grid-cols-2">
            {items.map((item, index) => (
              <motion.div
                key={item.productId}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/[0.03]"
              >
                <div className="grid gap-0 sm:grid-cols-[200px_1fr]">
                  <div className="relative min-h-[170px] sm:min-h-[210px]">
                    <Image
                      src={getOptimizedImageUrl(item.image)}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 200px"
                      onError={(e) => {
                        const target = e.currentTarget as HTMLImageElement
                        if (target && !target.src.includes('Cleanser.jpg')) {
                          target.src = '/categories/Cleanser.jpg'
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  </div>

                  <div className="flex flex-col p-4 sm:p-6">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.22em] text-gold/75">Saved Product</p>
                    <h2 className="mt-1.5 sm:mt-2.5 font-playfair text-lg sm:text-2xl text-white">{item.name}</h2>

                    <div className="mt-3 sm:mt-4">
                      {item.salePrice ? (
                        <div className="flex items-center gap-2.5">
                          <span className="text-lg sm:text-2xl font-semibold text-gold">
                            {formatPrice(item.salePrice)}
                          </span>
                          <span className="text-xs sm:text-sm text-gray-500 line-through">
                            {formatPrice(item.price)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-lg sm:text-2xl font-semibold text-white">
                          {formatPrice(item.price)}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto flex flex-wrap gap-2 pt-4 sm:pt-6">
                      <Button variant="gold" size="sm" onClick={() => handleMoveToCart(item)}>
                        <ShoppingBag className="mr-1.5 h-3.5 w-3.5" />
                        Move to Cart
                      </Button>

                      <Button variant="outline" size="sm" onClick={() => handleRemove(item.productId)}>
                        <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                        Remove
                      </Button>

                      <Button variant="outline" size="sm" asChild>
                        <Link href={item.slug ? `/products/${item.slug}` : '/products'}>
                          View
                        </Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
