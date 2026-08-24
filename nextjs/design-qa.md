# Nexus footer payment marks and 7-day returns — Design QA

## Comparison target

- Source visual truth:
  - `C:\Users\app\AppData\Local\Temp\codex-clipboard-29d9e991-f6ce-401e-b54d-b3be07f97849.png`
  - `C:\Users\app\AppData\Local\Temp\codex-clipboard-6d0b6bae-bff6-468d-a2ee-6bf71a377c77.png`
- Final implementation screenshots:
  - `D:\site-factory\sites\site-004-smart-home\nextjs\.playwright-cli\page-2026-07-27T05-12-30-702Z.png`
  - `D:\site-factory\sites\site-004-smart-home\nextjs\.playwright-cli\page-2026-07-27T05-12-45-991Z.png`
  - `D:\site-factory\sites\site-004-smart-home\nextjs\.playwright-cli\element-2026-07-27T05-13-46-777Z.png`
- Route and state: `/`, dark theme, page scrolled to footer, cookie banner dismissed.
- Desktop viewport: 1440 × 900 CSS px, device scale factor 1; screenshot 1440 × 900 px.
- Mobile viewport: 390 × 844 CSS px, device scale factor 1; screenshot 390 × 844 px.
- Source pixels: return reference 268 × 117 px; payment reference 501 × 79 px.
- Focused implementation pixels: return-copy capture 100 × 36 px; final payment group 380 × 28 px.
- Density normalization: all implementation captures use CSS scale at 1×. The supplied references are partial crops, so comparison used component proportions and visual hierarchy rather than full-frame pixel overlay.

## Full-view comparison evidence

- Desktop: the payment group sits in the footer utility row between copyright and the demo-store notice, preserving the existing three-part footer hierarchy.
- Mobile: the payment group remains centered and all five marks fit without horizontal overflow. The footer link/contact grid collapses to one column below the `sm` breakpoint, removing broken address and email wrapping.
- The existing OLED-black, Electric Blue, Geist typography, fine border, and restrained footer treatment remain unchanged.

## Focused-region comparison evidence

- The final focused payment capture was viewed together with the supplied payment reference. Visa, Mastercard, American Express, PayPal, and Apple Pay appear in the same order, with compact card proportions and consistent height.
- The supplied return reference was viewed together with the focused implementation copy. “30-Day Returns” is replaced by “7-Day Returns”; the supporting “Hassle-free policy” line remains unchanged.
- The return icon and surrounding trust-strip layout were intentionally preserved, so the focused crop validates only the requested copy change.

## Required fidelity surfaces

- Fonts and typography: existing Geist hierarchy is preserved. The payment label uses the footer’s uppercase tracking treatment and remains readable at 11 px.
- Spacing and layout rhythm: the payment group uses a compact 28 px mark height, a consistent 6 px mark gap, and responsive stacking without overflow.
- Colors and visual tokens: the new group inherits the existing muted text and border tokens. Brand marks retain recognizable official colors against the dark footer.
- Image quality and asset fidelity: card marks come from a payment-logo component library; Apple Pay comes from a dedicated brand-icon library. No placeholder, emoji, CSS drawing, or handcrafted SVG is used.
- Copy and content: homepage, product detail, and refund-policy return windows consistently state seven days. No “Available at launch” label was added.

## Findings

- No actionable P0, P1, or P2 differences remain.
- P3: the supplied reference uses a light footer surface while Nexus intentionally retains its established dark visual system; this is an expected adaptation, not design drift.

## Comparison history

1. First pass:
   - P2: Apple Pay mark was visually lighter and smaller than the other four marks.
   - P2: the 390 px footer kept contact information in a two-column grid, causing awkward word breaks.
2. Fixes:
   - Increased the Apple Pay mark to match the neighboring payment-card weight.
   - Changed the footer link/contact grid to one column below `sm`.
   - Removed the duplicate period after the legal company name.
3. Post-fix evidence:
   - Final desktop and mobile screenshots show balanced brand marks, readable contact information, and no horizontal overflow.
   - Browser console checks reported zero errors and zero warnings.

## Verification

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed; 137 static pages generated.
- Primary interaction checked: cookie banner dismissal.
- Browser console: 0 errors, 0 warnings on desktop and mobile sessions.

final result: passed
