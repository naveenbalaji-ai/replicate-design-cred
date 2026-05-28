
# CRED-Inspired Landing Page

A single-page, fully responsive React app inspired by CRED's premium fintech aesthetic — dark theme, bold typography, NeoPOP buttons, glassmorphism cards, and smooth scroll/scroll-triggered animations.

> Note: This will be an original design *inspired by* CRED's visual language (dark theme, NeoPOP, exclusivity messaging). I won't copy CRED's logo, brand marks, or proprietary copy. Content will be original placeholder text in a similar tone.

## Stack

- React 18 + Vite + TypeScript (project default)
- Tailwind CSS with custom dark theme tokens
- Framer Motion (animations, scroll reveals, magnetic buttons)
- lucide-react for icons
- Embla Carousel for testimonials marquee

Skipping Locomotive Scroll (native CSS smooth-scroll + Framer is enough and more reliable on mobile).

## Sections

1. **Navbar** — minimal, glass background on scroll, logo wordmark + CTA.
2. **Hero** — fullscreen, oversized display type, animated gradient mesh background, floating 3D card mockups, magnetic primary CTA, subtle mouse-follow glow.
3. **Trust / Members-only** — split layout, scroll-reveal headline (word-by-word), eyebrow tag, supporting image/illustration block.
4. **Features grid** — 6 NeoPOP cards: Bill Payments, Rewards, Cashback, Credit Score, UPI, Coins. Icon + title + copy + tilt-on-hover.
5. **NeoPOP showcase** — strip demonstrating 3D buttons and thick-shadow card components.
6. **Stats / Ratings** — animated counters (members, App Store, Play Store, payments processed) using IntersectionObserver + Framer.
7. **Testimonials** — infinite horizontal marquee of quote cards.
8. **Security** — 3 glass cards: Encryption, Secure Payments, Data Protection, with iconography and reassuring copy.
9. **CTA band** — large closing call-to-action with NeoPOP button.
10. **Footer** — columns (About, Careers, Privacy, Terms), social icons, fine print.

## Design tokens

- Background: near-black (#0A0A0B) with subtle radial gradients (violet/lime accent).
- Accent: electric lime `#D7FC51` (CRED-style) + secondary violet.
- Typography: bold display (Space Grotesk / Inter Tight) + clean sans body.
- NeoPOP: flat fill + offset solid shadow (e.g. `shadow-[6px_6px_0_0_#000]`), press-down translate on active.
- Glass cards: `bg-white/5 backdrop-blur border border-white/10`.

## Animation patterns

- Fade/slide-up on viewport enter (Framer `whileInView`).
- Word-stagger reveals for section headlines.
- Magnetic CTA buttons (cursor-tracking transform).
- Card tilt on hover (mouse-relative rotateX/Y).
- Infinite marquee (CSS keyframes) for testimonials and logos.
- Mouse-follow radial glow in hero.
- Animated counters easing to target on intersection.

## Folder structure

```text
src/
├── components/        # Navbar, Footer, NeoButton, GlassCard, MagneticButton, TiltCard, Counter, Marquee
├── sections/          # Hero, Trust, Features, NeoPopShowcase, Stats, Testimonials, Security, CtaBand
├── hooks/             # useMagnetic, useMousePosition, useCountUp
├── lib/               # utils, animation variants
├── assets/            # generated images (hero card mockups, etc.)
├── App.tsx
└── index.css          # theme tokens, marquee keyframes
```

## Responsiveness

Mobile-first. Hero type scales with `clamp()`. Features grid: 1 / 2 / 3 cols. Marquees pause on touch. Reduced-motion respected via `prefers-reduced-motion`.

## Assets

A couple of generated images for the hero floating card mockups and the trust section visual (premium dark fintech card renders).

## Out of scope

- No backend, auth, or real payments.
- No routing — single scrolling page.
- No GitHub repo / Vercel deploy steps (those are done outside Lovable; the app is deployable via Lovable's Publish).
