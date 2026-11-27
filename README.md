# FixMyScore.pro

Official website repository for **FixMyScore.pro** — US credit repair assistance and credit documentation services for individuals (B2C) and companies/agencies (B2B).

Includes:
- **Next.js App Router Application** (`src/`): TypeScript, Tailwind CSS v4, self-hosted `Poppins` & `Inter` fonts, `motion` animations, Zod validation, Nodemailer API routes, dynamic `sitemap.xml`, and `FAQPage` JSON-LD.
- **WordPress Theme Package** (`wordpress-theme/fixmyscore-pro/` and `fixmyscore-pro-wordpress-theme.zip`): Complete installable PHP WordPress theme with compiled Tailwind styles, self-hosted fonts, animations, automatic page creation on activation, and `wp_mail()` AJAX forms.

---

## Pages Included
- `/` — Home
- `/credit-repair` — Individual Credit Repair Assistance & Free Consultation Form
- `/services` — Full Individual (7) & Business (10) Services Catalog
- `/business-solutions` — B2B Agency Solutions, FTC Identity Theft Report Assistance & Partner Form
- `/how-it-works` — Step-by-Step Workflows & What We Can / Cannot Do
- `/pricing` — Clear Written Quotes (`price: null` fallback to *Request a Quote* / *Pricing provided after consultation*)
- `/faq` — Knowledge Base with Live Search, Sticky Category Tabs, Shareable Anchors & `FAQPage` JSON-LD
- `/articles` — Resources & Credit Education Landing Page
- `/about` — Mission, Compliance Standards & Core Principles
- `/contact` — Tabbed Individual / Agency Contact Form & Contact Info
- `/thank-you` & Custom `404`
- `/sitemap.xml` — Dynamic XML Sitemap

---

## Going Live — Option A: Deploy Next.js (Vercel / Node.js)

1. **Install & Verify Locally**
   ```bash
   npm install
   npm run build
   npm run start
   ```
2. **Configure Environment Variables**
   Copy `.env.example` to `.env.local` (or add these in Vercel / hosting dashboard):
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_SECURE`
   - `SMTP_USER`
   - `SMTP_PASS`
   - `SMTP_FROM`
   - `CONTACT_RECIPIENT_EMAIL`
3. **Update `TODO` Placeholders Before Launch**
   - Contact email, phone, address, and hours in `src/data/site.ts`
   - Consultation limits & B2B package details in `src/content/pricing.ts`
   - Policy/legal review wording in `src/content/faqs.ts` and `src/content/pricing.ts`
   - Replace `src/app/sitemap.ts` / `src/app/layout.tsx` domain if different from `https://fixmyscore.pro`

---

## Going Live — Option B: Deploy on WordPress

1. In WordPress Admin, open **Appearance → Themes → Add New → Upload Theme**.
2. Upload `fixmyscore-pro-wordpress-theme.zip` and click **Install Now**, then **Activate**.
   - On activation, the theme automatically creates all pages and sets the Front Page.
3. Open **Settings → Permalinks**, select **Post name**, and click **Save Changes**.
4. Configure an SMTP plugin (e.g., WP Mail SMTP) so `wp_mail()` form submissions deliver reliably.
5. Update `TODO` placeholders in `wordpress-theme/fixmyscore-pro/inc/data.php` (`fixmyscore_site_config()`, pricing, and FAQs).

---

## Motion System (`src/components/motion/`)

The Next.js app uses `motion` (`LazyMotion` with `domAnimation` + `MotionConfig reducedMotion="user"`) paired with desktop-only `Lenis` smooth scrolling (`MotionProvider.tsx`). All animations restrict themselves to GPU-composited `transform`, `opacity`, and SVG stroke properties (`pathLength`), and respect `prefers-reduced-motion: reduce`.

- **`tokens.ts`**: Shared easing (`MOTION_EASE`), durations (`MOTION_DURATION`), stagger delays (`MOTION_STAGGER`), viewport trigger (`once: true, margin: "-80px"`), and spring presets (`MOTION_SPRING`).
- **`MotionProvider.tsx`**: Wraps the root layout with `MotionConfig`, `LazyMotion`, and lazy-loaded desktop `Lenis`.
- **`Reveal.tsx`**: Directional fade/slide reveal (`up`, `left`, `right`, `none`) with `whileInView` or `immediate` mount mode.
- **`StaggerGroup.tsx`**: Parent `StaggerGroup` and child `StaggerItem` for sequenced lists, grids, and form fields.
- **`SplitHeading.tsx`**: Masked word-by-word heading reveal with optional eyebrow fade-in and growing 64px orange accent bar.
- **`ScrollProgress.tsx`**: Top 3px spring-driven orange reading progress bar.
- **`DrawLine.tsx`**: Horizontal or vertical accent bar (`scaleX` / `scaleY`) supporting view-triggered and scroll-linked progress.
- **`TiltCard.tsx`**: Desktop fine-pointer 3D tilt, `-6px` lift, orange border glow, and optional navy glow.
- **`AnimatedIcon.tsx`** & **`AnimatedSvgs.tsx`**: Spring/spin icon wrapper and self-drawing `AnimatedCheckSvg`, `AnimatedCrossSvg`, and `AnimatedShieldSvg`.
- **`StepTimeline.tsx`**: Horizontal or vertical step timeline with scroll-linked orange progress connector and scaling step badges.
- **`FloatingLoop.tsx`** & **`ParallaxLayer.tsx`**: Subtle 6s floating loop and desktop-only scroll parallax.
- **`PageTransition.tsx`** & **`src/app/template.tsx`**: 0.35s fade + 8px rise between route navigations.
- **`BackToTop.tsx`**: Spring-animated scroll-to-top button appearing after 600px of scroll.
