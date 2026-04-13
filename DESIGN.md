# Design Brief

**Tone:** Professional, aspirational, forward-leaning. Modern student portfolio platform—sophisticated without corporate stiffness. Glassmorphism signals premium quality; dark mode signals confidence.

**Differentiation:** Cyan/purple duality with glassmorphic cards creates distinctive premium aesthetic. Clean geometry + smooth motion = responsive, alive interface.

## Palette (Dark Mode)

| Role | L | C | H | Usage |
|------|---|---|---|-------|
| Background | 0.10 | 0.08 | 280 | Navy-to-purple gradient, immersive |
| Card | 0.14 | 0.08 | 280 | Glassmorphic base, `backdrop-blur-md` |
| Primary (Cyan) | 0.65 | 0.18 | 190 | CTAs, active states, energy |
| Secondary (Purple) | 0.60 | 0.15 | 300 | Hover, accents, depth |
| Foreground | 0.95 | 0.02 | 0 | Near-white text |
| Muted | 0.25 | 0.04 | 280 | Disabled, secondary text |
| Border | 0.20 | 0.06 | 280 | Subtle navy edges |

## Fonts

Display: Space Grotesk (bold, geometric, tech-forward)  
Body: DM Sans (clean, highly legible, professional)  
Mono: Geist Mono (technical, elegant)

## Elevation & Depth

Cards: `backdrop-blur-md`, `bg-white/8`, `border border-white/12`  
Hover: Scale 1.02, shadow glow (cyan), elevated shadow  
Rest: Soft directional shadow, subtle depth

## Structural Zones

| Zone | Treatment | Purpose |
|------|-----------|---------|
| Header/Nav | `glass` card, cyan underline | Navigation fixed, always accessible |
| Hero/Section | Gradient background, full-bleed color | Immersive, directional |
| Content | `glass` cards in grid, 24px gutters | Primary interaction surface |
| Footer | `glass-dark`, muted text | Grounded, not distracting |
| Buttons | Cyan primary, purple secondary | Clear action hierarchy |

## Spacing & Rhythm

Mobile-first: 16px base unit, 24px gutters, 12px internal padding  
Grid: 4-column mobile, 8-column tablet, 12-column desktop  
Cards: 12px border-radius, 16px internal padding

## Component Patterns

Buttons: `.btn-primary` (cyan, scale on hover), `.btn-secondary` (purple outline)  
Cards: `.glass` (glassmorphic), `.hover-lift` (scale + shadow)  
Forms: Focus states with cyan glow, slide-up animation on reveal

## Motion

Fade-in: 300ms on page load  
Slide-up: 400ms on form fields  
Hover: Immediate scale 1.02, shadow increase  
Active: Scale 0.95 feedback

## Constraints

No generic purples or default blues. Cyan and purple dominate. No full-screen gradients—layer gradient background with discrete cards. No heavy shadows—keep it refined. Animations should feel snappy, not bouncy.
