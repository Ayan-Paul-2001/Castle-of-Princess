import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils/cn'

const buttonVariants = cva(
  'inline-flex items-center justify-center whitespace-nowrap rounded-full text-xs sm:text-sm font-medium tracking-[0.02em] transition-all duration-300 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-[#07070a] disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-pearl text-[#07070a] font-semibold hover:bg-white shadow-[0_6px_20px_-6px_rgba(255,255,255,0.28)]',
        gold:
          'btn-luxury-sheen bg-[linear-gradient(125deg,#c99c28_0%,#f6e4a0_45%,#d4af37_80%,#faeec4_100%)] text-[#09080c] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_10px_26px_-8px_rgba(212,175,55,0.5)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_12px_30px_-6px_rgba(212,175,55,0.68)]',
        outline:
          'border border-white/15 bg-white/[0.035] text-pearl hover:bg-gold/[0.08] hover:border-gold/45 hover:text-gold-light backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,250,235,0.08)]',
        ghost:
          'text-gray-200 hover:bg-white/[0.08] hover:text-gold-light',
        link:
          'text-gold underline-offset-4 hover:underline hover:text-gold-light',
      },
      size: {
        default: 'h-9 sm:h-10 px-4 sm:px-5 py-1.5',
        sm: 'h-8 sm:h-9 px-3 sm:px-4 text-xs',
        lg: 'h-10 sm:h-12 px-5 sm:px-7 text-xs sm:text-sm md:text-base',
        xl: 'h-11 sm:h-12 md:h-14 px-5 sm:px-8 text-xs sm:text-sm md:text-base',
        icon: 'h-9 w-9 sm:h-10 sm:w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
