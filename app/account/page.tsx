import Link from 'next/link'
import { Heart, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react'
import { auth } from '@/lib/auth/config'
import { buttonVariants } from '@/components/ui/button'
import { ProfileClient } from '@/components/account/profile-client'

export default async function AccountPage() {
  const session = await auth()

  const user = session?.user
  const displayName = user?.name || 'Princess Member'
  const email = user?.email || ''

  return (
    <div className="min-h-screen px-4 py-6 sm:py-14 silk-overlay overflow-x-clip">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 sm:mb-10 text-center">
          <span className="text-gold font-cormorant text-xs sm:text-base uppercase tracking-[0.26em]">
            My Account
          </span>
          <h1 className="mt-2 sm:mt-3 font-playfair text-2xl sm:text-4xl font-bold text-gradient-gold md:text-5xl">
            Your Beauty Profile
          </h1>
          <p className="mx-auto mt-2 sm:mt-3 max-w-2xl text-xs sm:text-base text-gray-400">
            Manage your wishlist, track future orders, and keep your details ready for a faster checkout.
          </p>
        </div>

        {!session ? (
          <div className="mx-auto max-w-3xl rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 sm:p-8 md:p-11">
            <div className="flex flex-col items-start gap-5 md:flex-row md:items-center md:justify-between">
              <div className="max-w-xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-gold/20 bg-gold/10 px-3 py-1 text-[10px] sm:px-4 sm:py-1.5 sm:text-xs uppercase tracking-[0.24em] text-gold">
                  <ShieldCheck className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  Secure access
                </div>
                <h2 className="mt-4 sm:mt-5 font-playfair text-xl sm:text-3xl font-semibold text-white md:text-4xl">
                  Sign in to view your account
                </h2>
                <p className="mt-2 sm:mt-3 text-xs sm:text-base leading-relaxed text-gray-300">
                  Create an account or sign in to save your wishlist and keep your checkout details ready.
                </p>
              </div>

              <div className="flex w-full flex-col gap-2.5 md:w-auto md:min-w-[230px]">
                <Link
                  href="/auth/login?callbackUrl=%2Faccount"
                  className={buttonVariants({ variant: 'gold', size: 'default' })}
                >
                  Sign in
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="/auth/signup?callbackUrl=%2Faccount"
                  className={buttonVariants({ variant: 'outline', size: 'default' })}
                >
                  Create account
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <ProfileClient
              initialUser={{
                id: user?.id || '',
                name: displayName,
                email: email,
              }}
            />

            <div className="rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/[0.03] p-5 sm:p-8 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-gold/75">Quick actions</p>
                  <h3 className="mt-2 sm:mt-3 font-playfair text-xl sm:text-3xl font-semibold text-white">
                    Make it effortless
                  </h3>
                  <p className="mt-2 sm:mt-3 text-xs sm:text-base leading-relaxed text-gray-300">
                    Keep your favorites curated and discover products matched to your glow goals.
                  </p>
                </div>
                <div className="flex h-10 w-10 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gold/10 text-gold">
                  <Sparkles className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>
              </div>

              <div className="mt-5 sm:mt-8 grid gap-3 sm:gap-4 sm:grid-cols-2">
                <Link
                  href="/products?featured=true"
                  className="group rounded-xl sm:rounded-2xl border border-white/10 bg-black/40 p-4 sm:p-6 transition-colors hover:border-gold/30"
                >
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-gold/75">Featured</p>
                  <p className="mt-2 sm:mt-3 font-playfair text-lg sm:text-2xl text-white">Premium edit</p>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-gray-400">Curated heroes to start your routine.</p>
                  <p className="mt-4 sm:mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-gold transition-colors group-hover:text-gold-light">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </p>
                </Link>

                <Link
                  href="/concerns"
                  className="group rounded-xl sm:rounded-2xl border border-white/10 bg-black/40 p-4 sm:p-6 transition-colors hover:border-gold/30"
                >
                  <p className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-gold/75">Concerns</p>
                  <p className="mt-2 sm:mt-3 font-playfair text-lg sm:text-2xl text-white">Find your match</p>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm text-gray-400">Shop by glow goals in one click.</p>
                  <p className="mt-4 sm:mt-5 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-gold transition-colors group-hover:text-gold-light">
                    Browse
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </p>
                </Link>
              </div>

              <div className="mt-5 sm:mt-8 rounded-xl sm:rounded-2xl border border-gold/20 bg-gold/10 p-4 sm:p-6">
                <p className="text-[10px] sm:text-xs uppercase tracking-[0.24em] text-gold/80">Support</p>
                <p className="mt-2 sm:mt-3 font-playfair text-lg sm:text-2xl text-white">Need help with your routine?</p>
                <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-gray-300">
                  Check shipping and returns policies or reach out for product guidance.
                </p>
                <div className="mt-4 sm:mt-6 flex flex-wrap gap-2.5 sm:gap-3">
                  <Link href="/help" className={buttonVariants({ variant: 'outline', size: 'default' })}>
                    Help center
                  </Link>
                  <Link href="/contact" className={buttonVariants({ variant: 'gold', size: 'default' })}>
                    Contact us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
