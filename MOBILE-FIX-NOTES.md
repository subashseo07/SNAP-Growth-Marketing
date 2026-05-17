# SNAP Growth Marketing — Mobile Responsiveness Fix Notes

This document explains what was broken on mobile, what was changed, and where. All edits are scoped and production-safe: the large `css/style.css` was left untouched, and all new responsive rules live in a dedicated `css/mobile.css` that loads after it.

## Files Touched

| File | Change |
|---|---|
| `index.html` | Removed duplicate hero-stats block. Linked new `css/mobile.css`. |
| `css/mobile.css` | **New.** All mobile fixes live here — hamburger, typography, WhatsApp float, CTA hierarchy, grids. |
| `js/components.js` | Rewrote hamburger markup (no inline styles). Removed the JS `applyMobileNav()` inline-style manipulation. Added ESC/overlay-click/resize close handlers, ARIA attributes, body-scroll-lock via class. Added `loading="lazy"` to footer logo, `fetchpriority="high"` to nav logo, and explicit `width`/`height` on both. |

No changes to `css/style.css`. No changes to page HTML markup beyond removing the duplicate stats block and linking the new stylesheet.

---

## Issue-by-Issue

### 1. Hamburger not visible / not working

**Broken:** The hamburger button was authored with inline `style="display:none; …"` in `components.js`. The only thing turning it back on was a JS function (`applyMobileNav`) that set `hbg.style.display = 'flex'` on resize. Inline styles compete with CSS media queries, and because the CSS rule at `≤1023px` used `!important`, the two sources fought each other — so in some states the hamburger either rendered invisibly or was positioned behind the `.btn-nav` "Free Consultation" CTA.

**Fixed:**
- Rewrote the hamburger markup to have zero inline styles — just `<button class="hamburger">` with three empty `<span>`s.
- Deleted `applyMobileNav()` entirely. Visibility is now 100% CSS-driven via `@media (max-width: 1023px)` in `mobile.css`.
- Added proper ARIA: `aria-label`, `aria-expanded`, `aria-controls="nav-links"`.
- Hamburger has a dedicated `z-index: 905` above the menu overlay's 900 so it stays clickable.

### 2. Mobile menu toggle & UX

**Broken:** No ESC handling, no outside-click dismissal, body scroll lock leaked into desktop after resize.

**Fixed:**
- `openMenu`/`closeMenu` add/remove a `body.menu-open` class; CSS applies `overflow: hidden; touch-action: none` via that class (no inline styles, clean to remove).
- Escape key closes the menu.
- Tapping the dark overlay area of `.nav-links` (outside a link) closes it.
- Resizing up past 1024px auto-closes the menu, preventing stuck-open state.
- Open dropdowns are collapsed on close so they start clean next time.

### 3. Layout not scaling / elements zoomed or misaligned

**Broken:** Containers used hard widths, no safe-area handling, `.nav-container` could let the logo collide with the CTA button on narrow phones.

**Fixed:** In `mobile.css`:
- `html, body { max-width: 100%; overflow-x: hidden; }` + `img,video,svg,iframe { max-width: 100%; height: auto; }` to eliminate horizontal scroll.
- `.container` uses `width: 100%` with `20px` padding on mobile.
- `.nav-container` on `≤1023px` uses `flex` + `justify-content: space-between` with `min-width: 0` on the logo so it truncates instead of pushing neighbors off-screen.
- Hero padding reduced to `96px 20px 56px` for breathing room without crowding the fixed header.
- Viewport meta tag was already present on `index.html:5` (`width=device-width, initial-scale=1.0`) — verified and kept.

### 4. Duplicate stats section

**Broken:** Hero contained `.hero-stats` ("200+ Projects Done / 150+ Happy Clients / 6+ Years Experience") and immediately below, `#trust .trust-metrics` repeated the same three numbers plus a 4th ("98% Client Satisfaction"). Both were visible on mobile, stacked.

**Fixed:** Removed the `.hero-stats` block from `index.html`. Kept the `.trust-metrics` section because:
- It has the animated counters hooked up (`data-target`, IntersectionObserver in `main.js`).
- It has the 4th stat (Client Satisfaction).
- It's styled as a proper section with its own header hierarchy — gives the hero room to breathe.

### 5. Floating WhatsApp button overlapping content

**Broken:** Fixed at `bottom: 28px; right: 28px` with no safe-area handling and no body padding reserved — it sat on top of footer links and the final CTA on short screens.

**Fixed:**
- Moved to `bottom: calc(20px + env(safe-area-inset-bottom))` to respect iOS home indicator.
- `z-index: 750` — above content, below the `.lead-popup` modal (1000) so it never blocks a modal.
- Tooltip (`.wa-tooltip`) hidden on mobile — it's a hover-only element, useless on touch.
- Size reduced to `52×52` on `≤768px`, `48×48` on `≤380px`.
- `body { padding-bottom: 72px; }` on mobile reserves space so the button never obscures the last section's content.
- If the sticky CTA bar is visible, the WhatsApp button bumps up to `bottom: 80px` so they don't stack.

### 6. Typography & spacing

**Broken:** Body copy at `16px/1.7` was fine on desktop but paragraphs stretched edge-to-edge. Hero headline `clamp(2rem, 5vw, 3.4rem)` could render as 2rem even on a 360px phone — too big.

**Fixed:**
- `body { font-size: 15px; line-height: 1.65 }` on `≤768px`.
- Hero headline → `clamp(1.75rem, 7.5vw, 2rem)` (28–32px band).
- Section `h2` → `clamp(1.5rem, 6vw, 1.85rem)`.
- `.hero-sub { max-width: 46ch }` — forces a sensible reading measure.
- `p { max-width: 62ch; word-break: break-word; overflow-wrap: anywhere; }` prevents long URLs/emails from triggering horizontal scroll.

### 7. CTA hierarchy

**Broken:** On mobile both CTAs sat side-by-side wrapping awkwardly; the outline button had backdrop-filter blur that made it look nearly as prominent as the primary.

**Fixed:**
- Hero CTAs stack `flex-direction: column` on `≤768px`, each `width: 100%`.
- Primary keeps the gradient and a stronger shadow (`0 6px 22px`) — clearly dominant.
- Outline becomes transparent with a 1.5px border, no shadow — clearly secondary.
- Consistent `14px 22px / 0.95rem` sizing.

### 8. Performance

- `loading="lazy"` on the footer logo (below fold).
- `fetchpriority="high"` on the nav logo (above fold, LCP candidate).
- Explicit `width`/`height` on both logos to prevent CLS (layout shift).
- Reduced-motion media query respects `prefers-reduced-motion` — kills animations for users who've opted out.

---

## How to Verify

Open `index.html` on a mobile device or Chrome DevTools' device emulator at these widths:

| Width | Expect |
|---|---|
| 375px (iPhone SE) | Hamburger visible top-right, "Free Consultation" button hidden, no horizontal scroll, headline ~1.75rem, WhatsApp float 52×52 at bottom-right with safe-area margin. |
| 390px (iPhone 14) | Same as above. Tap hamburger → full-screen overlay menu. Tap a link or press ESC → closes. |
| 768px (iPad) | Still mobile layout — hamburger visible, hero single-column. |
| 1024px+ | Desktop layout — hamburger hidden, inline nav, hero two columns, CTAs side-by-side. |

Check the duplicate-stats fix by scrolling the landing page — you should see the animated trust metrics block (200+ / 150+ / 6+ / 98%) exactly once, not twice.

---

## What's Intentionally Out of Scope

- **Image compression / minification:** The repo ships hand-authored CSS/JS. Running through a minifier is a build-step decision (not appropriate to introduce without confirming your deploy pipeline). For production, add a build step or use a CDN-level minifier (Cloudflare Auto-Minify, Netlify Asset Optimization).
- **The other 20+ HTML pages** (`about.html`, `services.html`, etc.) inherit `style.css` + the new `mobile.css` automatically, and pull the same nav/footer from `components.js`. They should all pick up the fixes without further edits, but each should be spot-checked.
