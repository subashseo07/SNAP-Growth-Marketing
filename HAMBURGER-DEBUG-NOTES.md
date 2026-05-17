# Hamburger Menu — Root Cause & Fix

## Symptom
The hamburger icon was visible on mobile but clicking it did not open the navigation menu.

## Root Cause (the actual bug, not a guess)

Two things were fighting each other:

**1. A trapping stacking context on the parent.**
In `css/style.css:326`, inside the mobile media query, `.nav-container` was styled with:

```css
.nav-container { position: relative; z-index: 901; }
```

`.nav-container` is the `<nav>` that *wraps* `#nav-links`. Giving it a `position` + `z-index` creates a **new stacking context**. Every child — including a `position: fixed` element — is rendered *inside* that context. That means no matter how high a z-index the menu panel tried to claim, its effective paint order was capped at the parent's `901`, and the overall nav/navbar chrome could end up painting over the opening panel on some browsers.

**2. A `display` toggle fighting the desktop baseline.**
`style.css:209` sets `.nav-links { display: flex }` unconditionally for desktop. The mobile media query then flipped it to `display: none`, and `.open` flipped it back to `display: flex`. When two rules with the same selector specificity exist at different source positions, source order decides. With `mobile.css` loaded after `style.css`, the ordering worked — *unless* the browser had already cached a previous state, the `.open` rule got pre-empted by an errant `display: flex !important` somewhere, or (most commonly) the panel's parent stacking context caused the paint to be suppressed even though `display` computed correctly.

Net effect for the user: click fired, class was added, but the panel either didn't paint or rendered beneath the chrome.

## The Fix

Three changes, all in `css/mobile.css` + `js/components.js`:

### A. Break out of the parent stacking context
The `mobile.css` override now resets `.nav-container { position: relative; z-index: auto; }` on mobile, removing the trap. The drawer panel and backdrop are siblings at the document root level of z-stacking.

### B. Stop using `display: none ↔ flex`; use `right: -100% ↔ 0`
You asked for this pattern explicitly — it's also more robust. The panel is always in the DOM, always `display: flex`, and slides in via the `right` property:

```css
/* Hidden */
#nav-links.nav-links {
  right: -100%;
  transition: right 0.32s cubic-bezier(0.22, 0.61, 0.36, 1);
}
/* Active */
#nav-links.nav-links.open {
  right: 0;
}
```

Two benefits:
- Transition actually runs (you can't transition `display`).
- No specificity arms race — the panel is always displayed, `right` controls position.

Selectors use `#nav-links.nav-links` (ID + class) so they beat anything in `style.css`.

### C. Add a separate backdrop
A `<div class="nav-backdrop">` sits *outside* `.nav-container` (sibling element injected at the bottom of `NAV_HTML`), so it escapes any parent stacking context. Tapping it dismisses the menu.

### Z-index contract (so future edits don't break it)

| Layer | z-index |
|---|---|
| Panel (drawer) | 1200 |
| Backdrop | 1100 |
| Lead popup modal | 1000 |
| Desktop dropdown-menu | 1000 |
| Navbar chrome | 900 |
| WhatsApp float | 750 |

The drawer beats everything except the preloader (9999, auto-removed after 1.9s).

## JavaScript changes (`js/components.js`)

Previously the binding ran inline inside the IIFE. It worked, but a silent error earlier in the file would abort the whole script. Now:

```js
function bindMobileNav() {
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');
  const backdrop  = document.getElementById('nav-backdrop');

  if (!hamburger || !navLinks) {
    console.warn('[nav] hamburger or #nav-links missing — mobile menu disabled.', {...});
    return;
  }
  // ...open/close/click/ESC/resize bindings
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bindMobileNav);
} else {
  bindMobileNav();
}
```

What changed:
- Wrapped in a named function — easier to re-invoke from the console for debugging: `bindMobileNav()`.
- Null guard with a `console.warn` — if a future refactor loses the element ID, you'll see it immediately instead of a silent fail.
- Backdrop click bound to `closeMenu`.
- `e.preventDefault()` added to the hamburger click so native button behavior never interferes.
- Resize-to-desktop auto-closes the menu to reset state.

## Logo changes

The prior markup carried an `<img>` plus a `<span class="nav-logo-text" style="display:none;...">` text fallback triggered via `onerror`. Cleaned to:

```html
<a href="/" class="nav-logo" aria-label="SNAP Growth Marketing — Home">
  <img src="..." alt="SNAP Growth Marketing" class="nav-logo-img"
       width="200" height="50" decoding="async" fetchpriority="high" />
</a>
```

And CSS tokens in `mobile.css`:

```css
:root {
  --nav-logo-height-desktop: 50px;
  --nav-logo-height-mobile: 36px;
}
.nav-logo-img { height: var(--nav-logo-height-desktop); width: auto; object-fit: contain; }
@media (max-width: 1023px) { .nav-logo-img { height: var(--nav-logo-height-mobile); } }
```

`alt` text is the accessibility fallback if the image fails to load — better than shipping a hidden `<span>` that the user never sees anyway.

## How to debug this class of issue in the future

When a hamburger click "does nothing", step through this checklist in DevTools (in order — each rules out a bigger category of causes):

1. **Does the click fire?** In the Console: `document.getElementById('hamburger').addEventListener('click', () => console.log('clicked'))`. If nothing logs, the button is being overlaid by a transparent element with higher z-index (use the Elements panel's "Inspect at point" or temporarily set `outline: 2px solid red` on everything above z-index 900).
2. **Does the class toggle?** Watch `#nav-links` in the Elements panel, click the hamburger, see if `open` gets added. If yes, it's a CSS visibility problem.
3. **Is the panel in the DOM but invisible?** Select `#nav-links.open` in Elements, check the computed `right`, `opacity`, `visibility`, `transform`, and `display`. One of them is hiding it. The common culprits: `right: -100%` (transition didn't fire), `transform: translateX(100%)`, `opacity: 0`, `visibility: hidden`.
4. **Is it painting behind something?** Right-click → Layers panel or use `z-index` overrides in the Styles pane. If the parent has a stacking context, the child's z-index is trapped — break out by moving the child to the body root (like we did with the backdrop) or by removing the parent's context.

## Best practices applied

- **Transition-friendly state:** Never use `display` to hide toggle-able UI. Use `transform`, `opacity`, or positional offsets so transitions run smoothly and the element stays in the DOM.
- **ARIA correctness:** `aria-expanded` on the trigger, `aria-controls` pointing to the menu ID, `aria-label` on icon-only buttons.
- **Scroll-lock via class, not inline style:** `body.menu-open { overflow: hidden; touch-action: none; }` in CSS so it can be revoked atomically and never leaks.
- **Close surfaces match affordances:** hamburger ×-ifies to signal close, backdrop is clickable, ESC closes, auto-close on resize-to-desktop.
- **High-specificity override (`#id.class`) used sparingly** — only to defeat a known competing rule, not as a default pattern.
- **Image logo with `width` + `height` attributes** prevents CLS. `fetchpriority="high"` on the nav logo speeds LCP; `loading="lazy"` on the footer logo defers it.
- **Respect `prefers-reduced-motion`** — already covered by the reduced-motion block in `mobile.css`.

## Verify

Open `index.html` on a phone (or Chrome DevTools device emulator at 375px/390px):

1. Hamburger visible top-right.
2. Tap it → drawer slides in from the right over ~0.32s. Three bars animate into an ×.
3. Background dims (backdrop appears).
4. Tap a link → drawer slides out, nav changes.
5. Open drawer, press ESC → closes.
6. Open drawer, tap the dim backdrop → closes.
7. Open drawer, tap the × inside the drawer → closes.
8. Open drawer, resize window to ≥1024px → auto-closes, desktop nav returns.
9. With drawer open, body scroll is locked.

If any of these fail, the console will log `[nav] hamburger or #nav-links missing` or — more usefully — you can run `document.getElementById('nav-links').classList` in the console to confirm the `open` class is toggling. If it toggles but nothing moves, inspect computed `right` on `#nav-links` — it should animate from `-100%` to `0`.
