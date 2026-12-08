# RIFAD Transportation LLC — Corporate Website

A modern, responsive, production-ready corporate website for **RIFAD TRANSPORTATION LLC**, a UAE-based container transportation & logistics company established in 2023.

Built with **React 18 + Vite 5**, using **React Router** for client-side routing, **Lucide** icons, and a custom navy-blue + golden-yellow design system derived from the company's official logo and PDF company profile.

> Reliable Container Transportation Across the UAE.

---

## 1. Project Overview

This is a static single-page application (SPA) — there is **no backend, no database, and no paid APIs**. It deploys cleanly to free static hosts like **Netlify** or **Vercel**.

| Aspect | Detail |
| --- | --- |
| Company | RIFAD TRANSPORTATION LLC |
| Industry | Container Transportation & Logistics |
| Established | 2023 |
| Fleet | 8 container cargo trucks |
| Coverage | All seven UAE emirates |
| Stack | React 18, Vite 5, React Router 6, Lucide React |
| Hosting | Netlify or Vercel (free tier) |

### Pages

1. **Home** (`/`) — hero, stats, intro, featured services, why-choose-us, coverage, industries, CTA
2. **About Us** (`/about`) — overview, mission, vision, company at a glance, fleet info
3. **Services** (`/services`) — five service rows, 4-step process flow, industries served
4. **Fleet & Coverage** (`/fleet-and-coverage`) — fleet capability, all 7 emirates, industries
5. **Why Choose Us** (`/why-choose-us`) — four service standards, four commitments, working approach
6. **Contact** (`/contact`) — quick contact actions, full form, contact details, location note
7. **404** (`*`) — friendly not-found page

### Brand identity (extracted from the company profile PDF)

| Token | Hex |
| --- | --- |
| Navy primary | `#1F3A6E` |
| Navy deep | `#0F2547` |
| Gold accent | `#D9A521` |
| Gold deep | `#C99519` |
| Body text | `#1A1F2B` |
| Background | `#FFFFFF` / `#F8FAFC` |

Typography: **Inter** (UI / body) and **Playfair Display** (display accents), loaded from Google Fonts.

---

## 2. Folder Structure

```
rifad-website/
├── public/
│   ├── images/              # Optimized JPGs (hero, trucks, ports, warehouse, UAE)
│   ├── logo.png             # RIFAD logo (transparent PNG, extracted from PDF)
│   ├── logo@3x.png          # 3x version for retina displays
│   ├── favicon-32x32.png
│   ├── favicon-64x64.png
│   ├── apple-touch-icon.png
│   ├── logo.svg             # Fallback SVG logo
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── _redirects           # Netlify SPA redirects
│   └── _headers             # Netlify cache & security headers
├── src/
│   ├── components/
│   │   ├── Navbar.jsx + Navbar.css
│   │   ├── Footer.jsx + Footer.css
│   │   ├── CtaBanner.jsx + CtaBanner.css
│   │   ├── Icon.jsx          # Centralized Lucide icon mapper
│   │   ├── Seo.jsx           # Per-page meta tags via react-helmet-async
│   │   └── ScrollToTop.jsx
│   ├── pages/
│   │   ├── Home.jsx + Home.css
│   │   ├── About.jsx + About.css
│   │   ├── Services.jsx + Services.css
│   │   ├── FleetAndCoverage.jsx + FleetAndCoverage.css
│   │   ├── WhyChooseUs.jsx + WhyChooseUs.css
│   │   ├── Contact.jsx + Contact.css
│   │   └── NotFound.jsx + NotFound.css
│   ├── data/
│   │   └── company.js        # Single source of truth for all company info
│   ├── hooks/
│   │   └── useScrollReveal.js
│   ├── styles/
│   │   └── global.css        # Design system: colors, type, buttons, cards
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── netlify.toml
├── vercel.json
├── .gitignore
└── README.md
```

---

## 3. Prerequisites

- **Node.js** 18 or higher (Node 20 LTS recommended)
- **npm** 9+ (or pnpm / yarn — commands below use npm)

Verify Node is installed:

```bash
node --version    # should print v18.x or higher
npm --version
```

---

## 4. Install Dependencies & Run Locally

From the project root:

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server (hot reload)
npm run dev
```

The dev server starts on `http://localhost:3000`. Open it in your browser to view the site with hot module reloading.

> **Note on the sandbox preview:** the dev server in this sandbox is configured to bind `0.0.0.0:3000` so the preview gateway can reach it. When running on your own machine, Vite's default `localhost:5173` is fine — just update `vite.config.js` if you need a different port.

---

## 5. Create a Production Build

```bash
# Build the optimized production bundle into /dist
npm run build

# Preview the production build locally (serves /dist)
npm run preview
```

The build outputs to `dist/`. The output is fully static (HTML, JS, CSS, images) and is ready to deploy.

---

## 6. Deploy to Free Hosting

### Option A — Netlify (recommended)

**Method 1: Drag-and-drop (no Git required)**

1. Run `npm run build` locally. This creates a `dist/` folder.
2. Go to <https://app.netlify.com/drop> and log in (or sign up free).
3. Drag the entire `dist/` folder onto the page.
4. Netlify gives you a live URL like `https://rifad-transportation-xxxxx.netlify.app`.

**Method 2: Connect a Git repository (auto-deploys on every push)**

1. Push this project to a GitHub / GitLab / Bitbucket repository.
2. In Netlify, click **Add new site → Import an existing project**.
3. Pick the repo. Netlify auto-detects Vite. Confirm these settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click **Deploy site**. Netlify builds and hosts the site.
5. Subsequent pushes to the main branch auto-deploy.

The included `netlify.toml` and `public/_redirects` handle SPA routing (all routes return `index.html`) and set long-cache headers for `/assets/*` and `/images/*`.

### Option B — Vercel

1. Push this project to a Git repository.
2. Go to <https://vercel.com/new> and import the repo.
3. Vercel auto-detects Vite. Confirm:
   - **Framework preset:** Vite
   - **Build command:** `npm run build`
   - **Output directory:** `dist`
4. Click **Deploy**.

The included `vercel.json` handles SPA rewrites and cache headers.

### Option C — Cloudflare Pages

1. Push to a Git repo.
2. In Cloudflare Pages, **Create project → Connect to Git**.
3. Settings:
   - **Framework preset:** None
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Click **Save and Deploy**.
5. Add a SPA fallback (`*` → `/index.html`) under **Settings → Functions** if needed.

---

## 7. Get a Shareable Live Preview URL

After deploying with any of the methods above, the host gives you a public URL. Examples:

- Netlify: `https://rifad-transportation.netlify.app`
- Vercel: `https://rifad-transportation.vercel.app`
- Cloudflare: `https://rifad-transportation.pages.dev`

Share this URL directly with the client for review. No login required to view.

### Custom domain

To use the company's real domain `www.rifadtransportation.com`:

1. In your host's dashboard, go to **Domain settings → Add custom domain**.
2. Add `www.rifadtransportation.com` (and the apex `rifadtransportation.com`).
3. At your DNS provider, set:
   - `CNAME www → <your-netlify-or-vercel-hostname>`
   - `A record @ → 75.2.60.5` (Netlify) **or** the A records Vercel provides.
4. Wait for DNS to propagate (a few minutes to a few hours).
5. Enable HTTPS — hosts auto-provision free Let's Encrypt certificates.

> ⚠️ **Important:** Do **not** modify DNS or connect the existing `www.rifadtransportation.com` domain without explicit authorization from the company. The free Netlify/Vercel subdomain is fine for client review.

---

## 8. Updating the Website After Client Feedback

### Content updates

Almost all editable company content lives in **one file**:

```
src/data/company.js
```

Edit that file to change:
- Company name, tagline, description
- Phone, landline, email, WhatsApp, website
- Stats (established year, fleet size, coverage)
- Services list (title, description, image, icon)
- Process steps
- Service standards & commitments
- Emirates served
- Industries served
- Company-at-a-glance table
- Fleet capability list
- Navigation links

### Logo

Replace `public/logo.png` and `public/logo@3x.png` with new files (keep the same filenames, or update the references in `src/components/Navbar.jsx` and `src/components/Footer.jsx`). Recommended: transparent PNG, at least 400×300 px.

### Images

Drop new images into `public/images/` and update the references in `src/data/company.js` or the page JSX files.

### Colors / typography

Edit the CSS custom properties at the top of `src/styles/global.css`:

```css
:root {
  --navy-700: #1F3A6E;   /* primary brand color */
  --gold-500: #D9A521;   /* accent color */
  /* ...etc */
}
```

### Re-deploy after edits

- **Git-connected host:** commit and push → the host auto-rebuilds.
- **Drag-and-drop:** run `npm run build` locally, then drag the new `dist/` folder onto Netlify drop again (or use the Netlify dashboard → Deploys → Trigger deploy).

---

## 9. Contact Form Activation

The contact form on `/contact` currently opens the visitor's email client with the enquiry pre-filled (using a `mailto:` link). This works without any backend.

To collect submissions **directly without an email client**, integrate a free form service. Recommended options:

### Option A — Formspree (easiest)

1. Sign up at <https://formspree.io> (free tier: 50 submissions/month).
2. Create a new form and copy the endpoint URL (e.g. `https://formspree.io/f/abcdwxyz`).
3. In `src/pages/Contact.jsx`, change the `<form>` tag:

   ```jsx
   <form
     className="contact-form"
     action="https://formspree.io/f/abcdwxyz"
     method="POST"
     onSubmit={handleSubmit}
   >
   ```

   And replace the `handleSubmit` body with:

   ```js
   const handleSubmit = async (e) => {
     e.preventDefault()
     const res = await fetch('https://formspree.io/f/abcdwxyz', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
       body: JSON.stringify(formState),
     })
     if (res.ok) {
       setStatus({ type: 'success', message: 'Thank you — we will be in touch shortly.' })
       setFormState({ /* empty all fields */ })
     } else {
       setStatus({ type: 'error', message: 'Something went wrong. Please email us directly.' })
     }
   }
   ```

4. Submissions arrive in your Formspree inbox (and can be forwarded to `info@rifadtransportation.com`).

### Option B — Netlify Forms (only when hosted on Netlify)

1. Add `data-netlify="true"` and a hidden `form-name` field to the `<form>`:

   ```jsx
   <form
     name="contact"
     method="POST"
     data-netlify="true"
     onSubmit={...}
   >
     <input type="hidden" name="form-name" value="contact" />
     {/* rest of fields */}
   </form>
   ```

2. Add a static HTML version of the form to `public/index.html` (Netlify requires this to detect the form at build time — see Netlify Forms docs).
3. Submissions appear in the Netlify dashboard under **Forms**.

### Option C — Getform

Similar to Formspree. Sign up at <https://getform.io`, follow their setup, and point the form `action` to your Getform endpoint.

---

## 10. SEO Summary

- Unique `<title>` and `<meta name="description">` on every page (via `react-helmet-async`).
- Open Graph + Twitter Card metadata.
- `robots.txt` and `sitemap.xml` in `public/`.
- Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`, headings in order).
- Descriptive `alt` text on all images.
- Canonical URLs.
- Business keywords used naturally in headings and body copy:
  - Container Transportation UAE
  - 20ft Container Transport
  - 40ft Container Transport
  - Container Truck Services UAE
  - Port to Warehouse Transportation
  - Logistics Transportation UAE

---

## 11. Performance & Accessibility

- Optimized JPEGs (progressive, quality ~82, max width 1400–2000px).
- Lazy-loaded images (`loading="lazy"`) except the hero (`fetchpriority="high"`).
- Manual chunk splitting for React vendor and icons.
- Long-cache headers for `/assets/*` and `/images/*` (configured in `netlify.toml`, `vercel.json`, and `public/_headers`).
- Accessible: keyboard focus styles, ARIA labels on icon-only buttons, semantic markup, sufficient color contrast (navy/white, gold/navy).
- Respects `prefers-reduced-motion`.

---

## 12. Browser Support

- Modern evergreen browsers: Chrome, Edge, Firefox, Safari (last 2 versions).
- Mobile Safari iOS 14+, Chrome Android.

---

## 13. License & Attribution

- Source code: proprietary to RIFAD Transportation LLC.
- Logo: extracted from the official RIFAD Transportation LLC company profile PDF.
- Photography: royalty-free stock imagery sourced for demonstration. Replace with company-owned photography before final production deployment.
- Fonts: Inter and Playfair Display (Google Fonts — open source licenses).

---

## 14. Support & Maintenance

For technical questions about this codebase, refer to the inline comments in each component. For content or branding changes, edit `src/data/company.js` first — most updates require no other file changes.

**Company contact (from official profile):**

- Mobile: +971 55 555 1097
- Landline: +971 4 834 7677
- Email: info@rifadtransportation.com
- Website: www.rifadtransportation.com
- Location: United Arab Emirates
