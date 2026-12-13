# PAW & POLISH — Luxury Pet Grooming Salon Website

A complete, production-quality website for **PAW & POLISH**, a luxury pet grooming salon and spa, implemented across three progressive phases:
1. **Phase 1 & 2 (`phase-1-2/`)**: Pure semantic HTML5, raw CSS3 (Flexbox, Grid, Custom Properties), and Vanilla JavaScript with full dark/light theme persistence, scroll reveals, and interactive form validation.
2. **Phase 3 (`phase-3-tailwind/`)**: Complete migration to **Tailwind CSS v4** (`@tailwindcss/cli`), preserving the identical visual aesthetic, typography, color system, dark mode, responsiveness, and custom SVG head animations.

---

## Features

- **Botanical Luxury Design System**: Soft Ivory (`#F8F6EF`), Soft Sage Green (`#E8EBDD`), Muted Olive (`#A8B59A`), Deep Forest Green (`#405746`), and Warm Terracotta (`#C68F72`) paired with `Playfair Display` headings and `Poppins` body text.
- **Sticky Deep Forest Green Navigation**: Brand emblem, smooth section links with Warm Terracotta underline, active section tracking, light/dark botanical theme toggle, and an accessible animated mobile hamburger drawer (closes on link click, outside click, or `Escape`).
- **Frameless Full-Body Dog & Cat Shaking Animation**:
  - Zero image frame, circle, arch, card, or border—both transparent-background pets stand naturally on the Soft Ivory background (`#F8F6EF` / dark mode `#131915`) with subtle ambient floor shadows.
  - **Dog Full-Body Rig** (`dog-head.webp`, `dog-ear-left.webp`, `dog-ear-right.webp`, `dog-shoulders.webp`, `dog-torso.webp`, `dog-paws.webp`, `dog-tail.webp`): Gentle breathing and tail wagging, followed by a natural head → shoulders → torso → tail shaking wave with realistic floppy ear movement (`dogFullShakeHead`, `dogEarFlapLeft`, `dogEarFlapRight`, `dogShouldersWave`, `dogTorsoWave`, `dogTailWagAndShake`).
  - **Cat Full-Body Rig** (`cat-head.webp`, `cat-eyelid-left.webp`, `cat-eyelid-right.webp`, `cat-shoulders.webp`, `cat-torso.webp`, `cat-paws.webp`, `cat-tail.webp`): Independent stretch, gentle head-to-tail fur shake, natural blinking, and rhythmic tail motion (`catFullShakeHead`, `catShouldersWave`, `catTorsoWave`, `catTailMotion`, `catBlink`).
  - Controlled by `IntersectionObserver` (replays on viewport re-entry) and disabled automatically under `prefers-reduced-motion: reduce`.
- **Consistent Indian Rupee (`₹`) Pricing**:
  - **Pricing Packages**: **Basic Grooming – ₹499**, **Premium Grooming – ₹999**, **Luxury Spa Package – ₹1,499**, and **Complete Pet Care – ₹2,499**.
  - Matching `₹` starting rates across **Services** (`From ₹999`, `From ₹499`) and the **Booking Form** service selector, with zero `$` symbols anywhere on the site.
- **Realistic Editorial Pet Photography**:
  - **Services**: Cream Toy Poodle (`service-full-grooming.webp`), cream puppy in a waffle-weave spa towel (`service-bath-spa.webp`), and a Seal bicolor Ragdoll cat being gently brushed (`service-styling-cat.webp`).
  - **About & Gallery**: Gentle groomer brushing a Cavalier King Charles Spaniel (`about-salon.webp`), plus Golden Retriever, Persian cat, Maltipoo, Cockapoo before-and-after, Cavalier Spaniel, and Maltese portraits (`gallery-1.webp` to `gallery-6.webp`).
- **Complete Salon Sections**:
  - **Services**: 3 equal-height cards (`Full Grooming`, `Bath & Spa`, `Styling & Trimming`) with image zoom and pre-selection links.
  - **About Us**: Two-column editorial layout highlighting *Gentle Care*, *Professional Grooming*, and *Pet Happiness*.
  - **Why Pet Parents Choose Us**: 4 minimalist trust blocks.
  - **Grooming Gallery**: Responsive CSS Grid showcasing freshly groomed dogs, styled pets, botanical baths, and before-and-after results (`WebP`, lazy-loaded).
  - **Pricing**: 3 sample grooming packages (`Essential Care`, `Premium Grooming`, `Luxury Spa Experience`) with clear disclaimers that final pricing depends on pet size and coat condition.
  - **Testimonials**: 3 clearly labeled sample client stories.
  - **Appointment Booking**: Clean, minimal centered card (`max-width: 720px`) with 8 essential fields (**Pet Owner Name**, **Phone Number**, **Pet Type** [Dog / Cat], **Pet Name**, **Grooming Service** [Bathing, Haircut, Nail Trimming, Full Grooming], **Preferred Appointment Date**, **Preferred Time Slot**, and **Additional Message (Optional)**), a clear **Confirm Appointment** button, and instant client-side validation & confirmation message.
  - **Footer**: Deep black (`#171411`) layout with quick links, services, editable contact placeholders, circular champagne-gold social icons, and `© 2026`.
- **Dark & Light Mode**: Persistent theme toggle stored in `localStorage` under `paw-polish-theme` with sun/moon icon switching.

---

## Technologies

- **Phase 1–2**: HTML5, CSS3 (Flexbox, CSS Grid, CSS Custom Properties, Keyframe Animations), Vanilla ES6+ JavaScript, WebP imagery.
- **Phase 3**: Tailwind CSS v4.3.5 (`tailwindcss` + `@tailwindcss/cli`), Vanilla JavaScript, Vercel & Netlify static build configs.

---

## Project Structure

```text
pet-grooming/
├── phase-1-2/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── script.js
│   └── assets/
│       └── images/           # 11 optimized WebP images
├── phase-3-tailwind/
│   ├── index.html
│   ├── src/
│   │   ├── input.css         # Tailwind v4 @theme tokens + custom SVG keyframes
│   │   └── main.js
│   ├── dist/
│   │   └── output.css        # Minified Tailwind production stylesheet
│   ├── assets/
│   │   └── images/           # 11 optimized WebP images
│   ├── package.json
│   ├── vercel.json
│   └── netlify.toml
├── docs/
│   └── screenshots/          # Desktop (light/dark) & mobile QA captures
├── README.md
├── Prompts.md
└── .gitignore
```

---

## Running Phase 1–2 (Raw HTML, CSS & JS)

No build tools are required for Phase 1–2.

1. Open `phase-1-2/index.html` directly in a browser, or serve it with any local static server:
   ```bash
   npx serve phase-1-2
   ```

---

## Running Phase 3 (Tailwind CSS v4)

### Tailwind Installation & Commands

1. Navigate to `phase-3-tailwind/`:
   ```bash
   cd phase-3-tailwind
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Build the minified production CSS (`dist/output.css`):
   ```bash
   npm run build
   ```
4. Or watch for changes during development:
   ```bash
   npm run dev
   ```
5. Preview locally with any static server:
   ```bash
   npx serve .
   ```

---

## Frameless Full-Body Dog & Cat Animation

The Hero section displays a real Golden Retriever and a real British Shorthair cat on completely transparent backgrounds—with no circle, arch, border, or box—resting naturally on Soft Ivory (`#F8F6EF`):
- **Anatomical Traveling Shake Wave**: Each animal is segmented with cosine-feathered overlaps (`dog-head`, `dog-ear-left`, `dog-ear-right`, `dog-shoulders`, `dog-torso`, `dog-paws`, `dog-tail`, and `cat-head`, `cat-eyelid-left/right`, `cat-shoulders`, `cat-torso`, `cat-paws`, `cat-tail`).
- **Independent Timing & Pauses**: The dog breathes and wags its tail before performing a head → shoulders → torso → tail shake with flapping ears (`6.4s` loop); the cat stretches, blinks, sways its tail, and performs an independent head-to-tail shake (`7.6s` loop, `0.5s` offset).
- **Viewport Replay & Reduced Motion**: `IntersectionObserver` replays the animation when re-entering the viewport, and `@media (prefers-reduced-motion: reduce)` disables all motion.

---

## Responsive QA & Lighthouse Verification

Automated headless Chrome verification tested both `phase-1-2` and `phase-3-tailwind` across all six target widths (`1440px`, `1024px`, `768px`, `425px`, `375px`, and `320px`):

- **Horizontal Overflow**: `0px` overflow (`scrollWidth === innerWidth`) across all 6 widths on both versions.
- **Media, Framing & Currency Checks**: All 24 `.webp` images loaded cleanly (`0` broken images), `heroPetSvgs: 0`, frameless hero stage (`background: transparent`, `border: 0`, `border-radius: 0`), `0` `$` symbols (`18` `₹` symbols), all full-body dog & cat animations active on load, `IntersectionObserver` replay verified, and `prefers-reduced-motion` verified.
- **Interactive Checks**: Theme toggle + `localStorage` persistence, hamburger open/Escape/link close, sticky header, back-to-top button, service pre-selection (`Haircut & Styling – ₹499`), and 8-field booking validation & confirmation message all passed.
- **Lighthouse Audits**:
  - **Phase 1–2**: Performance **95**, Accessibility **100**, Best Practices **96**, SEO **100**
  - **Phase 3 (Tailwind)**: Performance **99**, Accessibility **100**, Best Practices **96**, SEO **100**

---

## Screenshots

| Phase 1–2 (Desktop Light) | Phase 3 Tailwind (Desktop Light) |
| --- | --- |
| ![Phase 1-2 Desktop Light](docs/screenshots/phase-1-2-desktop-light.png) | ![Phase 3 Desktop Light](docs/screenshots/phase-3-tailwind-desktop-light.png) |

| Phase 3 Pricing (INR ₹) | Phase 3 Mobile (375px) |
| --- | --- |
| ![Phase 3 Pricing](docs/screenshots/phase-3-tailwind-pricing.png) | ![Phase 3 Mobile 375px](docs/screenshots/phase-3-tailwind-mobile-375.png) |

| Phase 3 Tailwind (Desktop Dark) | Phase 1–2 (Desktop Light) |
| --- | --- |
| ![Phase 3 Desktop Dark](docs/screenshots/phase-3-tailwind-desktop-dark.png) | ![Phase 1-2 Desktop Light](docs/screenshots/phase-1-2-desktop-light.png) |

---

## GitHub & Deployment Instructions

*(No remote repository or live deployment URL has been created yet because GitHub/Vercel/Netlify authentication is not configured in this environment.)*

### 1. Push to a Public GitHub Repository
A local Git repository is initialized in `pet-grooming/`. Commit and push to your GitHub account:
```bash
cd pet-grooming
git add .
git commit -m "feat: add PAW & POLISH luxury pet grooming website (Phases 1-3)"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

### 2. Deploy the Tailwind Version to Vercel or Netlify

**Option A — Vercel** (`phase-3-tailwind/vercel.json` is pre-configured):
1. Authenticate once with `npx vercel login`.
2. Run from `phase-3-tailwind/`:
   ```bash
   cd phase-3-tailwind
   npx vercel --prod
   ```
   *(Or import your GitHub repository in the Vercel dashboard and set the **Root Directory** to `phase-3-tailwind`.)*

**Option B — Netlify** (`phase-3-tailwind/netlify.toml` is pre-configured):
1. Authenticate once with `npx netlify login`.
2. Run from `phase-3-tailwind/`:
   ```bash
   cd phase-3-tailwind
   npx netlify deploy --prod
   ```
   *(Or connect the GitHub repository in Netlify with **Base directory**: `phase-3-tailwind`, **Build command**: `npm run build`, **Publish directory**: `.`.)*

