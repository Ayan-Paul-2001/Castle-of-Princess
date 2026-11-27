<div align="center">
  <img src="public/icon-512.png" alt="Castle of Princess Emblem" width="108" height="108" />

  <h1>Castle of Princess</h1>
  <p><strong>Luxury Korean Skincare &amp; K-Beauty eCommerce Platform (Storefront + Admin CMS)</strong></p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15_App_Router-000000?style=for-the-badge&logo=nextdotjs&logoColor=d4af37" alt="Next.js 15" />
    <img src="https://img.shields.io/badge/Node.js-26_LTS-0b0a0e?style=for-the-badge&logo=nodedotjs&logoColor=d4af37" alt="Node.js 26 LTS" />
    <img src="https://img.shields.io/badge/TypeScript-5-0b0a0e?style=for-the-badge&logo=typescript&logoColor=d4af37" alt="TypeScript" />
    <img src="https://img.shields.io/badge/MongoDB-Mongoose-0b0a0e?style=for-the-badge&logo=mongodb&logoColor=d4af37" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-0b0a0e?style=for-the-badge&logo=tailwindcss&logoColor=d4af37" alt="Tailwind CSS" />
  </p>
</div>

---

Luxury-themed Korean skincare &amp; K-Beauty eCommerce web application for Bangladesh (`৳` BDT), built with **Next.js 15 App Router**, **Tailwind CSS**, **Framer Motion**, **NextAuth**, and **MongoDB**. Features an editorial obsidian-and-gold storefront, responsive mobile-first design, full Admin Dashboard, and a **Rich-Text CMS** with customizable luxury typography.

## What’s Inside

### Storefront (Customer)
- **Editorial Luxury UI:** Curated font system (`Playfair Display`, `Cormorant Garamond`, `Cinzel`, `Bodoni Moda`, `Lora`, `Plus Jakarta Sans`), obsidian-velvet specular cards, gold hairline dividers, and mobile-first responsive proportions.
- **K-Beauty Catalog:** 20 seeded authentic Korean skincare products across 9 brands (`COSRX`, `Beauty of Joseon`, `Anua`, `Some By Mi`, `Round Lab`, `SKIN1004`, `Laneige`, `Innisfree`, `Torriden`) and 11 categories.
- **Shopping Experience:** Product search (Home header search bar + catalog filters), hover Quick Add, Cart Drawer with live Free Shipping meter (`৳2,000`), Wishlist, and Checkout (`COD`, `bKash`, `Nagad`, promo coupons).
- **Content & Discovery:** CMS-driven Home, Brands, and About pages, Skin Concerns explorer, Beauty Journal blog, and customer reviews.

### Admin Dashboard & Rich-Text CMS
- **Analytics & Operations:** KPI revenue dashboard, orders management, sales tracking, customer directory, products/categories/brands CRUD, coupons, banners, reviews, newsletter, and store settings.
- **Rich-Text CMS (`/admin/cms`):** Visual accordion editor for **Home**, **Brands**, and **About** pages with live storefront sync (`no-store` + Next.js path revalidation) and XSS-sanitized rich-text formatting:
  - **7 Fonts:** Playfair Display, Cormorant Garamond, Cinzel Royal, Bodoni Moda, Lora Editorial, Plus Jakarta Sans, Inter Clean
  - **Formatting:** Bold, Italic, Gold Underline, Strikethrough, Text Sizes, Alignment
  - **Color & Highlighting:** 4 luxury highlighter swatches (`Gold Glow`, `Rose Silk`, `Champagne`, `Mint Calm`) and 5 text color swatches
- **Media Uploads:** Admin image upload endpoint powered by Cloudinary.

---

## Default Admin Login Details

Sign in at **`/auth/login`** (admin accounts automatically redirect to **`/admin`**).

### 1. Seeded Admin Accounts (`npm run seed:admins`)

| Role | Email | Password |
| :--- | :--- | :--- |
| **Development Admin** | `admin@castle.local` | `admin12345` |
| **Store Owner Admin** | `castleofprinces@gmail.com` | `Admin@owner` |

Run the admin seeder to create or reset these accounts in MongoDB:

```bash
npm run seed:admins
```

### 2. Environment-Variable Auto-Provisioned Admin

You can also define a default admin in `.env.local` (read by `lib/auth/config.ts`). On first login, NextAuth automatically creates this admin record in MongoDB if it does not already exist:

```env
DEFAULT_ADMIN_EMAIL=admin@castle.local
DEFAULT_ADMIN_PASSWORD=your-strong-password
DEFAULT_ADMIN_NAME=Castle Admin
```

> **Security Note:** Always change or remove the default seeded passwords before deploying to production.

---

## Quick Start (Local)

```bash
npm install
cp .env.example .env.local
npm run seed:admins  # Creates default admin accounts in MongoDB
npm run seed:demo    # Seeds 20 K-beauty demo products, categories, brands, coupons, reviews & CMS
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the storefront or [http://localhost:3000/admin](http://localhost:3000/admin) for the Admin Dashboard.

---

## Tech Stack

- **Runtime:** Node.js 26 Active LTS (`v26.13.1`, compatible with `>=24.0.0`)
- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling & Motion:** Tailwind CSS + Framer Motion + Lucide Icons
- **State:** Zustand (cart + wishlist + shipping discount persistence)
- **Auth:** NextAuth v5 (Credentials provider, JWT sessions, middleware route guards)
- **Database:** MongoDB + Mongoose (`users`, `orders`, `cmspages`, `storedatas`, `blogposts`, `newsletters`)
- **Sanitization & Media:** `sanitize-html`, `sharp` (favicon/icon pipeline), Cloudinary (CMS uploads)
- **Payments & Email:** Cash on Delivery, bKash/Nagad manual verification, SSLCommerz module, Resend / Nodemailer / EmailJS

---

## Brand Icon & Favicon Pipeline

The master brand emblem lives at [`public/brand-icon-master.png`](public/brand-icon-master.png) (champagne-gold & rose-gold palace archway spire, Korean lotus silk petals, and luminous crystal glass-skin droplet on deep obsidian) and powers:
- Browser favicons (`/favicon.ico`, `/favicon-32x32.png`, `/favicon-16x16.png`, `/icon.png`)
- Apple Touch & PWA icons (`/apple-icon.png`, `/icon-192.png`, `/icon-512.png`, [`public/manifest.json`](public/manifest.json))
- Header & Footer brand mark
- Dynamic `/favicon.ico` route ([`app/favicon.ico/route.ts`](app/favicon.ico/route.ts)) with optional Admin Settings override

To regenerate all PNG and multi-resolution `.ico` assets from the master emblem:

```bash
node scripts/create-favicons.js
```

---

## Environment Variables

### Required for Production

```env
MONGODB_URI=mongodb+srv://...
NEXTAUTH_SECRET=...           # or AUTH_SECRET
NEXTAUTH_URL=https://your-domain.com
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Generate a secure secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### Optional Integrations

```env
# Default auto-provisioned admin (optional)
DEFAULT_ADMIN_EMAIL=admin@castle.local
DEFAULT_ADMIN_PASSWORD=your-strong-password
DEFAULT_ADMIN_NAME=Castle Admin

# Cloudinary (CMS & product image uploads)
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

# Resend
RESEND_API_KEY=...

# SSLCommerz
SSLCOMMERZ_STORE_ID=...
SSLCOMMERZ_STORE_PASSWORD=...
SSLCOMMERZ_SANDBOX=true
```

---

## Routes Overview

### Storefront
- `/` — Home (CMS-driven with rich text)
- `/products` & `/products/[slug]` — K-Beauty catalog, filters, product details & reviews
- `/brands` — Curated Korean brands (CMS-driven)
- `/concerns` — Shop by skin concern
- `/blog` & `/blog/[slug]` — Beauty Journal articles
- `/wishlist` & `/checkout` — Saved items & checkout flow
- `/account` & `/account/orders` — Member profile & order history (auth protected)
- `/about` (CMS-driven), `/contact`, `/privacy`, `/terms`, `/shipping`, `/returns`, `/cookies`, `/help`

### Admin (`/admin/*`, requires `role === 'admin'`)
- `/admin` — Analytics dashboard
- `/admin/cms` & `/admin/cms/[key]` — Rich-text CMS (`home` | `brands` | `about`)
- `/admin/products`, `/admin/categories`, `/admin/orders`, `/admin/sales`, `/admin/customers`, `/admin/coupons`, `/admin/banners`, `/admin/campaigns`, `/admin/blog`, `/admin/newsletter`, `/admin/reviews`, `/admin/settings`

---

## Useful Scripts

```bash
npm run dev                  # Start local Next.js dev server
npm run typecheck            # Run TypeScript check (tsc --noEmit)
npm run lint                 # Run ESLint (next lint)
npm run build                # Build production bundle
npm start                    # Start production server
npm run seed:admins          # Seed default admin users in MongoDB
npm run seed:demo            # Seed K-beauty demo catalog, orders, reviews & CMS
node scripts/create-favicons.js  # Regenerate favicon.ico & icon PNGs
```

---

## Deploy to Vercel

1. Push your repository to GitHub and import it into Vercel (Framework Preset: **Next.js**).
2. Add the required environment variables (`MONGODB_URI`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`, `NEXT_PUBLIC_SITE_URL`, and optional Cloudinary/admin keys).
3. Allow Vercel network access in MongoDB Atlas.
4. Deploy — Vercel runs `npm install` and `npm run build` automatically.
