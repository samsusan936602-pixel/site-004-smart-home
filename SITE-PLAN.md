# SITE-004: Nexus — Smart Home Accessories

## Brand Positioning
- **Name:** Nexus
- **Domain:** nexushome.tech (未部署)
- **Audience:** 25-45 tech-savvy homeowners, early adopters, smart home enthusiasts
- **Tone:** Precise, technical, premium, quietly intelligent
- **References:** Apple Store, Tesla accessories, Linear.app, Nanit.com

## Design Read
"Reading this as: DTC e-commerce for tech-savvy homeowners, with an Ethereal Glass (dark tech) aesthetic, leaning toward Tailwind v4 + Geist font + Framer Motion."

- **Vibe Archetype:** Ethereal Glass — OLED black (#07070A), radial mesh gradients, vantablack cards, backdrop-blur
- **Layout Archetype:** Asymmetrical Bento — masonry-like CSS Grid with varying cell sizes
- **Dials:** DESIGN_VARIANCE: 8 / MOTION_INTENSITY: 7 / VISUAL_DENSITY: 4

## Categories (6)
| slug | name | target |
|------|------|--------|
| lighting | Smart Lighting | 20+ |
| plugs | Plugs & Outlets | 20+ |
| sensors | Sensors & Monitors | 20+ |
| security | Security & Cameras | 20+ |
| hubs | Hubs & Controllers | 20+ |
| chargers | Cables & Chargers | 20+ |

## Design System
- **Font:** Geist (display + body) + Geist Mono (meta) — via next/font/google
- **Palette:** Cold Luxury — OLED black (#07070A) bg, silver (#E4E4E7) text, Electric Blue (#3B82F6) accent
- **CSS:** @theme inline, 20+ named classes
- **Components:** CVA Button/Card/Badge/Input, shadcn/ui pattern
- **Animation:** Framer Motion whileInView, cubic-bezier(0.32,0.72,0,1)
- **Cards:** Double-Bezel nested (outer shell ring-1 ring-white/10 p-1.5 rounded-[2rem] + inner core bg-black/40 inset shadow)

## Homepage 8 Sections
1. Hero — split layout, "Engineer your home's intelligence" + product hero image
2. Trust strip — free shipping / 2-year warranty / setup guides / 4.9 rating
3. Categories — bento grid 6 cells varying sizes
4. Featured products — 4 ProductCards with Double-Bezel
5. Tech specs — asymmetric feature grid
6. Brand story — editorial split with real image
7. Reviews — 3 testimonials with specific product names
8. Newsletter — glass CTA card
