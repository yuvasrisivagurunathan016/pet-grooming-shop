# Prompts & Beginner-Friendly Architecture Guide — PAW & POLISH

This document records the prompts used to design, build, test, and migrate the **PAW & POLISH** luxury pet grooming salon website across all three development phases, followed by plain-language explanations of the core web technologies used.

---

## 1. Prompts Used During Development

### Master Project Prompt (User Specification)
The full project was guided by the Master Project Prompt specifying:
- **Brand Design System**: Warm Ivory (`#F8F4ED`), Cream (`#F2EADF`), Champagne Gold (`#C5A46D`), Soft Gold (`#D9BD8B`), Deep Black (`#171411`), Dark Brown (`#29221B`), White (`#FFFFFF`), Muted Grey (`#77716A`); `Playfair Display` headings + `Poppins` body.
- **Phase 1 (Raw HTML5, CSS3, Vanilla JS)**: Sections A–J (Sticky Navbar, Hero with independent animated Dog & Cat heads, 3 Service Cards, About Section, Why Pet Parents Love Us, Responsive Gallery, Sample Pricing Packages, Sample Testimonials, Validated Booking Form, Deep Black Footer).
- **Phase 2 (UI/UX Enhancements)**: Light/dark theme toggle with `localStorage` persistence, sun/moon icons, frosted-glass sticky header, smooth scrolling, `IntersectionObserver` scroll reveals, hover lift/zoom micro-interactions, back-to-top button, animated mobile hamburger drawer closing on link click or `Escape`, and `prefers-reduced-motion` support.
- **Phase 3 (Tailwind CSS v4 Migration)**: Utility-first migration preserving the visual layout, colors, typography, dark mode, booking validation, and independent SVG head animations.

### Asset Generation Prompts (`image-generator`)
All 11 editorial pet spa images were generated with cohesive studio lighting, warm ivory/cream palettes, and realistic fur texture, then converted to optimized `.webp` files:
1. **Hero Alcove Backdrop (`hero-backdrop.webp`)**: Minimalist limewash plaster arch alcove with a plush cream boucle cushion and warm sunlight shadows (kept stationary behind the animated SVG dog and cat).
2. **Full Grooming (`service-full-grooming.webp`)**: Freshly groomed apricot Toy Poodle on an ivory travertine table with a thin champagne-gold collar.
3. **Bath & Spa (`service-bath-spa.webp`)**: Fluffy cream puppy wrapped in a warm ivory waffle-weave spa towel.
4. **Styling & Trimming (`service-styling.webp`)**: Scissor-styled white Bichon Frise on a beige linen pedestal.
5. **About Salon (`about-salon.webp`)**: Gentle groomer in a beige linen apron brushing a relaxed Cavalier King Charles Spaniel.
6. **Gallery Portfolio (`gallery-1.webp` to `gallery-6.webp`)**: Groomed Golden Retriever, Persian cat on linen cushion, Maltipoo in a botanical bubble bath, Cockapoo before-and-after comparison, Cavalier Spaniel trim, and Maltese resting in a cream spa robe.

### QA & Audit Prompt (Automated Verification Script)
An automated Puppeteer + Lighthouse script verified:
- Zero horizontal overflow across `1440px`, `1024px`, `768px`, `425px`, `375px`, and `320px`.
- Independent `.dog-head` and `.cat-head` animations with stationary `.dog-body` / `.cat-body`, plus `IntersectionObserver` viewport replay and `prefers-reduced-motion` compliance.
- Theme persistence in `localStorage`, mobile drawer `Escape`/link dismissal, form field validation, and Lighthouse audits.

---

## 2. Core Web Concepts Explained (Beginner-Friendly Guide)

### Flexbox (`display: flex`)
Think of **Flexbox** as a smart single-line organizer—either a horizontal row or a vertical column.
- In our **navigation bar**, Flexbox puts the logo on the left, links in the center, and buttons on the right, keeping everything vertically centered.
- Inside each **service card** and **pricing card**, Flexbox stacks the image, title, description, and button in a column and stretches the description (`flex: 1`) so all three cards stay the exact same height, with their bottom buttons aligned evenly.

### CSS Grid (`display: grid`)
While Flexbox excels at one row or one column at a time, **CSS Grid** arranges items in **two dimensions** (rows and columns at once).
- In the **Services** and **Pricing** sections, Grid creates 3 equal columns on desktop (`repeat(3, 1fr)`), then cleanly switches to 1 column on mobile.
- In the **Grooming Gallery**, Grid lets the featured Golden Retriever portrait span 2 rows tall (`row-span-2`) and the Before-and-After photo span 2 columns wide (`col-span-2`), creating an editorial magazine layout without fragile positioning hacks.

### Media Queries (`@media`)
**Media queries** let CSS ask questions about the visitor's screen or preferences before applying rules:
- **Screen width breakpoints** (`@media (max-width: 1024px)`, `@media (max-width: 900px)`, `@media (max-width: 600px)`): These shrink padding, switch multi-column grids into stacked single columns, and swap desktop links for a mobile hamburger button so a `320px` phone never has horizontal scrolling.
- **Accessibility preference** (`@media (prefers-reduced-motion: reduce)`): Checks whether the visitor has turned on "Reduce Motion" in their operating system and turns off head-tilting, blinking, and slide-in transitions for their comfort.

### JavaScript (ES6+)
**JavaScript** brings static HTML and CSS to life in response to user actions:
- **Theme toggling**: Swaps `data-theme="light"` and `data-theme="dark"` on `<html>` when the sun/moon button is clicked.
- **Form validation**: Checks required fields, phone digit count, email syntax, and future dates before allowing submission, showing clear error messages next to the exact field that needs attention.
- **Dynamic pre-selection**: Clicking **Book Now** on a pricing card automatically selects that package in the booking form below.

### `localStorage`
**`localStorage`** is a tiny key-value notebook built into your web browser that remembers settings even after you refresh or close the tab.
- When you switch to **Dark Mode**, JavaScript saves `paw-polish-theme = "dark"` inside `localStorage`.
- The next time you load the page, JavaScript reads that saved value immediately so your preferred theme stays active.

### `IntersectionObserver`
Normally, tracking whether a user scrolled down to a section required firing scroll calculations dozens of times per second. **`IntersectionObserver`** is a modern browser API that efficiently watches elements and notifies JavaScript *only* when an element enters or leaves the visible screen area:
1. **Scroll Reveals**: Cards smoothly fade and rise into view once they cross into the screen.
2. **Hero Pet Animation Replay**: Watches `#hero-pet-stage`. When you scroll down past the hero, it pauses the animation; when you scroll back up and the dog and cat re-enter view, it restarts their head-tilting and blinking animations cleanly.
3. **Active Navbar Indicator**: Highlights whichever section (`Home`, `Services`, `About Us`, `Gallery`, `Pricing`, `Contact`) is currently centered on screen.

