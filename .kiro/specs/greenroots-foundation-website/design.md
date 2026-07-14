# Design Document — GreenRoots Foundation Website

## Overview

A single-file static website (`index.html`) with embedded CSS and vanilla JavaScript. No build tools or frameworks are required, making it easy to open directly in a browser or host on any static server. The design follows a green/earthy color palette with clean typography and responsive layouts built with CSS Flexbox and Grid.

---

## Architecture

```
greenroots-foundation-website/
└── index.html        # All HTML, CSS (in <style>), and JS (in <script>) in one file
```

A single-page application structure where each "page" is a full-width `<section>` with a unique `id`. Navigation links use anchor hrefs for smooth-scroll.

---

## Components and Interfaces

### Navigation Bar
- Fixed/sticky at top, `z-index` high enough to overlay all sections.
- Logo text on the left, nav links on the right.
- Mobile: hamburger icon (☰) toggles a dropdown nav list.
- Active link highlighting via scroll-spy (IntersectionObserver).

### Hero Section (`#home`)
- Full viewport height (`100vh`), background: dark green overlay on a nature image (CSS gradient fallback if image missing).
- Centered text: tagline `<h1>`, sub-tagline `<p>`, two CTA buttons ("Join Us", "Donate").

### Mission Intro + Program Highlights (`#home` continued or `#programs-preview`)
- Two-part layout: short mission paragraph centered, then a 3–4 card grid below.
- Cards: icon (emoji or SVG), title, one-line description.

### About Us (`#about`)
- Story/Mission/Vision: two-column layout (text + decorative image placeholder) on desktop, stacked on mobile.
- Core Values: 4-item icon grid.
- Team: 3–4 cards in a flex row, each with circular avatar placeholder, name, and role.

### Programs / Services (`#programs`)
- 4-card grid (2×2 on tablet, 1-col on mobile).
- Each card: icon, title, description paragraph.

### Impact / Gallery (`#impact`)
- Stats bar: 4 counters in a flex row with large number + label.
- Gallery: CSS grid, 3 columns on desktop, 2 on tablet, 1 on mobile. Placeholder colored divs with overlay text.

### Contact Us (`#contact`)
- Two-column layout: form on the left, contact info + social icons on the right.
- Form: Name, Email, Message (textarea), Submit button. HTML5 `required` validation.
- Social icons: Unicode/SVG icons or emoji fallbacks.

### Footer
- Dark background, 3-column layout: about blurb, quick links, social icons.
- Copyright row at the bottom.

---

## Data Models

All content is static and hardcoded in HTML. No backend or data layer.

| Section | Content |
|---|---|
| Hero | Tagline, sub-tagline, 2 CTA buttons |
| Programs (preview) | 4 cards: icon, name, 1-line desc |
| About | Story paragraph, 4 values, 4 team members |
| Programs | 4 full program cards |
| Impact | 4 stats, 6–8 gallery placeholders |
| Contact | Form fields, address/phone/email, social links |

---

## Visual Design

### Color Palette

| Role | Color |
|---|---|
| Primary green | `#2d6a4f` |
| Light green | `#52b788` |
| Accent / CTA | `#f77f00` (warm orange) |
| Background light | `#f0f4f0` |
| Background dark (footer/nav) | `#1b4332` |
| Text dark | `#212529` |
| Text light | `#ffffff` |

### Typography
- Headings: `'Playfair Display', Georgia, serif` — loaded via Google Fonts
- Body: `'Inter', system-ui, sans-serif` — loaded via Google Fonts
- Base size: 16px, line-height 1.6

### Spacing
- Section padding: `80px 0` desktop, `48px 0` mobile
- Container max-width: `1100px`, centered with `margin: 0 auto; padding: 0 24px`

---

## Responsive Breakpoints

| Breakpoint | Layout behavior |
|---|---|
| `> 1024px` | Full multi-column layouts |
| `768px – 1024px` | Reduced columns, some stacking |
| `< 768px` | Single-column, hamburger nav, stacked cards |

---

## Component Layout Diagrams

### Navigation
```
[ Logo ]  [ Home | About | Programs | Impact | Contact | Donate↗ ]
```
Mobile:
```
[ Logo ]  [ ☰ ]
  └── Home
  └── About
  └── Programs
  └── Impact
  └── Contact
```

### Hero
```
┌─────────────────────────────────────┐
│  (full-screen green overlay image)  │
│                                     │
│   Rooted in Community,              │
│   Growing a Greener Future          │
│   [short mission line]              │
│   [ Join Us ]  [ Donate ]           │
└─────────────────────────────────────┘
```

### Program Cards (desktop)
```
┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
│ 🌱   │ │ 📣   │ │ 🏫   │ │ ♻️   │
│Tree  │ │Aware.│ │School│ │Waste │
└──────┘ └──────┘ └──────┘ └──────┘
```

### Stats Bar
```
┌──────────┬──────────┬──────────┬──────────┐
│ 10,000+  │  50+     │  200+    │  30+     │
│  Trees   │ Communts │Volunteers│  Events  │
└──────────┴──────────┴──────────┴──────────┘
```

---

## Error Handling

- Contact form uses HTML5 `required` and `type="email"` for basic validation — no JS form submission (static site).
- Gallery images use colored CSS placeholder divs, so no broken image icons.
- Google Fonts load via `<link>` with a system font fallback stack in CSS.

---

## Testing Strategy

- Open `index.html` directly in a browser — no server required.
- Resize browser window to verify responsive breakpoints at 320px, 768px, and 1200px.
- Click all nav links and verify smooth scroll to correct sections.
- Toggle hamburger menu on a narrow viewport.
- Submit the contact form with empty fields and verify HTML5 validation fires.
- Check color contrast ratios for accessibility (text on backgrounds should meet WCAG AA).
