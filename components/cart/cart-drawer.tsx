'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { X, Plus, Minus, ShoppingBag, Trash2, Sparkles } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useCartStore, CartItem } from '@/stores/cart-store'
import { formatPrice } from '@/lib/utils/cn'
import { Button } from '@/components/ui/button'
import { getOptimizedImageUrl } from '@/lib/utils/cloudinary-url'

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getTotalPrice } =
    useCartStore()
  const total = getTotalPrice()

  const FREE_SHIPPING_GOAL = 2000
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_GOAL - total)
  const shippingProgress = Math.min(100, Math.round((total / FREE_SHIPPING_GOAL) * 100))

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeCart}
          className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50"
        />
      )}

      {/* Drawer */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: isOpen ? 0 : '100%' }}
        exit={{ x: '100%' }}
        transition={{ type: 'tween', duration: 0.3 }}
        className="fixed right-0 top-0 h-full w-full sm:w-[440px] glass-dark border-l border-gold/20 z-50 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3.5 sm:p-6 border-b border-white/10">
          <div>
            <p className="font-cinzel text-[9px] uppercase tracking-[0.28em] text-gold/75">
              Beauty Bag
            </p>
            <h2 className="font-playfair text-lg sm:text-2xl font-bold text-white flex items-center mt-0.5">
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 mr-2 text-gold" />
              Your Cart
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 sm:p-2 hover:bg-white/10 rounded-full transition-colors"
            aria-label="Close cart drawer"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
          </button>
        </div>

        {/* Free Shipping Meter */}
        {items.length > 0 && (
          <div className="px-4 py-2.5 sm:px-6 border-b border-white/[0.08] bg-gold/[0.04]">
            <div className="flex items-center justify-between text-[11px] sm:text-xs mb-1.5">
              {remainingForFreeShipping > 0 ? (
                <span className="text-pearl/85">
                  Add <strong className="tabular-price text-gold-light">{formatPrice(remainingForFreeShipping)}</strong> for{' '}
                  <span className="text-gold">Free Shipping</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-emerald-300 font-medium">
                  <Sparkles className="h-3.5 w-3.5 text-gold" />
                  Complimentary Free Shipping unlocked!
                </span>
              )}
              <span className="tabular-price text-[10px] text-gold/80 font-medium">{shippingProgress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                style={{ width: `${shippingProgress}%` }}
                className="h-full rounded-full bg-[linear-gradient(90deg,#c99c28,#f6e4a0,#d4af37)] transition-all duration-500"
              />
            </div>
          </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-14 h-14 sm:w-20 sm:h-20 text-gray-700 mb-3" />
              <h3 className="text-lg sm:text-xl font-semibold text-white mb-1.5">
                Your cart is empty
              </h3>
              <p className="text-xs sm:text-sm text-gray-500 mb-5">
                Discover our premium Korean skincare products
              </p>
              <Button variant="gold" size="default" onClick={closeCart} asChild>
                <Link href="/products">Start Shopping</Link>
              </Button>
            </div>
          ) : (
            <div className="space-y-3 sm:space-y-4">
              {items.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onRemove={() => removeItem(item.id)}
                  onUpdateQuantity={(qty) => updateQuantity(item.id, qty)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 sm:p-6 border-t border-white/10 bg-black/50">
            <div className="flex justify-between items-center mb-2.5 sm:mb-4">
              <span className="text-sm text-gray-400">Subtotal</span>
              <span className="text-xl sm:text-2xl font-bold text-gold">
                {formatPrice(total)}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-500 mb-3.5 sm:mb-4">
              Shipping and taxes calculated at checkout
            </p>
            <div className="space-y-2 sm:space-y-2.5">
              <Button variant="gold" size="lg" className="w-full" asChild>
                <Link href="/checkout" onClick={closeCart}>
                  Proceed to Checkout
                </Link>
              </Button>
              <Button
                variant="outline"
                size="default"
                className="w-full"
                onClick={closeCart}
              >
                Continue Shopping
              </Button>
            </div>
          </div>
        )}
      </motion.div>
    </>
  )
}

function CartItemCard({
  item,
  onRemove,
  onUpdateQuantity,
}: {
  item: CartItem
  onRemove: () => void
  onUpdateQuantity: (qty: number) => void
}) {
  const price = item.salePrice || item.price

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="flex gap-3 p-3 sm:gap-4 sm:p-4 glass rounded-xl sm:rounded-2xl"
    >
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0 rounded-lg sm:rounded-xl overflow-hidden">
        <Image
          src={getOptimizedImageUrl(item.image)}
          alt={item.name}
          fill
          className="object-cover"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement
            if (target && !target.src.includes('Cleanser.jpg')) {
              target.src = '/categories/Cleanser.jpg'
            }
          }}
        />
      </div>

      <div className="flex-1 min-w-0">
        <h3 className="text-xs sm:text-sm font-semibold text-white line-clamp-2 mb-1">
          {item.name}
        </h3>
        {item.variant && (
          <p className="text-[11px] text-gray-500 mb-1.5">Variant: {item.variant}</p>
        )}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onUpdateQuantity(item.quantity - 1)}
              className="p-1 glass rounded-full hover:bg-white/10 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-6 text-center text-xs sm:text-sm font-medium">{item.quantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.quantity + 1)}
              className="p-1 glass rounded-full hover:bg-white/10 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="text-gold text-xs sm:text-sm font-bold">
            {formatPrice(price * item.quantity)}
          </span>
        </div>
      </div>

      <button
        onClick={onRemove}
        className="self-start p-1.5 text-gray-500 hover:text-red-500 transition-colors"
        aria-label="Remove item"
      >
        <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </motion.div>
  )
}
