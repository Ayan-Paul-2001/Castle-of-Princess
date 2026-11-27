'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, BookOpen, Clock3, Sparkles } from 'lucide-react'
import { blogPosts } from '@/lib/blog-data'

const categories = [
  { name: 'Glass Skin', href: '/products?concern=glass-skin' },
  { name: 'Acne Guide', href: '/products?concern=acne' },
  { name: 'Sensitive Skin', href: '/products?concern=sensitive' },
  { name: 'Brand Reviews', href: '/brands' },
]

const editorialPoints = [
  'Routine education tailored to Bangladeshi weather and lifestyle.',
  'Concern-based reading paths for acne, dehydration, glow, and sensitivity.',
  'Product discovery links that flow directly into curated shop collections.',
]

function safeReadLocalPosts(): any[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem('cop_blog_posts_v1')
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function BlogPage() {
  const [posts, setPosts] = useState<any[]>(blogPosts)

  useEffect(() => {
    let ignore = false
    async function load() {
      try {
        const response = await fetch('/api/blog', { cache: 'no-store' })
        let dbJson: any[] = []
        if (response.ok) {
          dbJson = await response.json()
        }

        const dbPosts = (Array.isArray(dbJson) ? dbJson : []).map((post: any) => ({
          slug: post.slug,
          title: post.title,
          excerpt: post.excerpt,
          image: post.image || 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400&h=1100&fit=crop&auto=format',
          category: post.category,
          readTime: '5 min read',
          publishedAt: post.publishedAt || new Date().toISOString(),
          author: 'Castle of Princess Editorial Team',
          href: `/blog/${post.slug}`,
          ctaLabel: 'Shop routine essentials',
          ctaHref: '/products?sort=featured',
          keyPoints: [],
          sections: [],
        }))

        // Load local posts marked as 'published'
        const local = safeReadLocalPosts()
        const localPosts = local
          .filter((post: any) => post.status === 'published')
          .map((post: any) => ({
            slug: post.slug,
            title: post.title,
            excerpt: post.excerpt,
            image: post.coverImage?.url || 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1400&h=1100&fit=crop&auto=format',
            category: post.category,
            readTime: '5 min read',
            publishedAt: post.updatedAt || new Date().toISOString(),
            author: 'Castle of Princess Editorial Team',
            href: `/blog/${post.slug}`,
            ctaLabel: 'Shop routine essentials',
            ctaHref: '/products?sort=featured',
            keyPoints: [],
            sections: [],
          }))

        // Merge all posts (Local drafts first, then database posts, then static posts)
        // Deduplicate by slug
        const merged: any[] = []
        const addedSlugs = new Set<string>()

        // 1. Add local drafts
        for (const post of localPosts) {
          if (!addedSlugs.has(post.slug)) {
            merged.push(post)
            addedSlugs.add(post.slug)
          }
        }

        // 2. Add database posts
        for (const post of dbPosts) {
          if (!addedSlugs.has(post.slug)) {
            merged.push(post)
            addedSlugs.add(post.slug)
          }
        }

        // 3. Add static posts
        for (const post of blogPosts) {
          if (!addedSlugs.has(post.slug)) {
            merged.push(post)
            addedSlugs.add(post.slug)
          }
        }

        // Sort by date descending (newest first)
        merged.sort((a, b) => {
          const timeA = new Date(a.publishedAt).getTime()
          const timeB = new Date(b.publishedAt).getTime()
          return timeB - timeA
        })

        if (ignore) return
        setPosts(merged)
      } catch (error) {
        console.error('Error loading posts:', error)
      }
    }
    load()
    return () => {
      ignore = true
    }
  }, [])

  // Find the latest post whose category is 'Featured' or 'feature' (case-insensitive)
  const featuredPost = posts.find(
    (post) =>
      post.category?.toLowerCase() === 'featured' ||
      post.category?.toLowerCase() === 'feature'
  )

  // Rest of categories will show in Latest Read Section
  const secondaryPosts = featuredPost
    ? posts.filter((post) => post.slug !== featuredPost.slug)
    : posts

  return (
    <div className="min-h-screen silk-overlay overflow-x-clip">
      <section key="blog-hero" className="px-4 py-6 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl sm:rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.18),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-[1px]"
          >
            <div className="grid gap-0 overflow-hidden rounded-[calc(1rem-1px)] sm:rounded-[calc(2rem-1px)] bg-black/75 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="p-5 sm:p-9 md:p-11">
                <span className="luxury-pill px-3.5 py-1 text-[10px] sm:px-4 sm:py-1.5 sm:text-[11px] font-cinzel uppercase tracking-[0.26em] text-gold-light">
                  Beauty Journal
                </span>
                <h1 className="mt-3 sm:mt-5 font-playfair text-2xl sm:text-4xl font-bold leading-tight text-pearl md:text-6xl">
                  Editorial skincare guidance with a luxury brand voice.
                </h1>
                <p className="mt-3 sm:mt-5 max-w-2xl font-lora text-xs sm:text-base leading-relaxed sm:leading-7 text-gray-300">
                  Explore routines, ingredient insights, brand reviews, and glow-focused articles
                  designed to educate and convert with premium polish.
                </p>

                <div className="mt-4 sm:mt-7 flex flex-wrap gap-2 sm:gap-3">
                  {categories.map((category) => (
                    <Link
                      key={category.name}
                      href={category.href}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs sm:px-4 sm:py-2 sm:text-sm text-gray-200 transition-colors hover:border-gold/30 hover:text-gold"
                    >
                      {category.name}
                    </Link>
                  ))}
                </div>

                <div className="mt-5 sm:mt-8 space-y-2.5 sm:space-y-3">
                  {editorialPoints.map((point) => (
                    <div key={point} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-300">
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 sm:h-4 sm:w-4 flex-shrink-0 text-gold" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative min-h-[200px] sm:min-h-[340px]">
                <Image
                  src="https://images.unsplash.com/photo-1517841905240-472988babdf9?w=1400&h=1200&fit=crop&auto=format"
                  alt="Luxury skincare editorial"
                  fill
                  className="object-cover opacity-75"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-7">
                  <div className="rounded-xl sm:rounded-[1.5rem] border border-white/10 bg-black/50 p-3.5 sm:p-5 backdrop-blur-xl">
                    <p className="text-[10px] sm:text-xs uppercase tracking-[0.26em] text-gold/80">Content That Converts</p>
                    <p className="mt-1.5 sm:mt-2 font-playfair text-base sm:text-2xl text-white">
                      Skincare storytelling designed to support SEO, trust, and product discovery.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {featuredPost && (
        <section key="featured-post" className="px-4 py-6 sm:py-10">
          <div className="mx-auto max-w-7xl">
            <div className="mb-5 sm:mb-10 flex flex-col gap-2.5 sm:gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <span className="text-gold font-cormorant text-xs sm:text-base uppercase tracking-[0.26em]">
                  Featured Article
                </span>
                <h2 className="mt-1.5 sm:mt-3 font-playfair text-2xl sm:text-4xl font-bold text-gradient-gold md:text-5xl">
                  The premium edit
                </h2>
              </div>
              <Link
                href={featuredPost.href}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-light"
              >
                Read article
                <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
              </Link>
            </div>

            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              className="overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/[0.03]"
            >
              <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="relative min-h-[190px] sm:min-h-[320px]">
                  <Image
                    src={featuredPost.image}
                    alt={featuredPost.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                </div>

                <div className="flex flex-col p-5 sm:p-8 md:p-10">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-gray-400">
                    <span className="rounded-full border border-gold/20 bg-gold/10 px-3 py-1 uppercase tracking-[0.2em] text-gold">
                      {featuredPost.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock3 className="h-3.5 w-3.5" />
                      {featuredPost.readTime}
                    </span>
                  </div>
                  <h3 className="mt-3 sm:mt-5 font-playfair text-xl sm:text-3xl text-white">{featuredPost.title}</h3>
                  <p className="mt-2.5 sm:mt-4 max-w-xl text-xs sm:text-base leading-relaxed text-gray-300">{featuredPost.excerpt}</p>
                  <div className="mt-5 sm:mt-auto pt-4 sm:pt-8">
                    <Link
                      href={featuredPost.href}
                      className="inline-flex h-9 sm:h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 sm:px-6 text-xs sm:text-sm text-white transition-colors hover:border-gold/30 hover:text-gold"
                    >
                      Explore topic
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.article>
          </div>
        </section>
      )}

      <section key="latest-posts" className="px-4 py-8 sm:py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-5 sm:mb-10 flex items-center gap-2.5">
            <BookOpen className="h-4 w-4 sm:h-5 sm:w-5 text-gold" />
            <h2 className="font-playfair text-2xl sm:text-4xl md:text-5xl font-bold text-white">Latest Reads</h2>
          </div>

          <div className="grid gap-4 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {secondaryPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="overflow-hidden rounded-2xl sm:rounded-[2rem] border border-white/10 bg-white/[0.03]"
              >
                <div className="relative aspect-[16/10] sm:aspect-[4/3]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />
                </div>
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between gap-2 text-xs text-gray-400">
                    <span className="text-gold">{post.category}</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock3 className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="mt-2.5 sm:mt-3 font-playfair text-lg sm:text-2xl text-white">{post.title}</h3>
                  <p className="mt-2 sm:mt-3 text-xs sm:text-sm text-gray-300 leading-relaxed">{post.excerpt}</p>
                  <Link
                    href={post.href}
                    className="mt-4 sm:mt-6 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] text-gold transition-colors hover:text-gold-light"
                  >
                    Explore topic
                    <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
