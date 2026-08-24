# Sacred Psalm Design Tokens

The single source of truth for colors, typography, spacing, and motion used by
the Sacred Psalm Web Design system. Mirror these values into the project's
`client/src/index.css` `@theme` and `@layer base` blocks.

## Color Palette (oklch first, hex fallback)

| Token            | oklch                | hex       | Use                                        |
| ---------------- | -------------------- | --------- | ------------------------------------------ |
| `--pearl`        | `oklch(0.97 0.018 85)` | `#FAF6EC` | Page background (psalm paper)             |
| `--pearl-soft`   | `oklch(0.985 0.012 85)` | `#FBF8F0` | Card background, elevated surfaces        |
| `--sapphire`     | `oklch(0.26 0.09 285)` | `#1A1F4A` | CTA fill, headings on pearl, footer       |
| `--sapphire-ink` | `oklch(0.32 0.08 285)` | `#2A2F5C` | Body text on pearl                        |
| `--ink-soft`     | `oklch(0.36 0.06 290)` | `#3A3454` | Long-form body copy                       |
| `--gold-bright` | `oklch(0.78 0.13 75)` | `#D4B05A` | Hairlines, ornaments, large display gold  |
| `--gold-deep`   | `oklch(0.62 0.145 68)` | `#A8842B` | Outlines, emphasis on pearl (large only)  |
| `--gold-soft`   | `oklch(0.94 0.08 85 / 0.4)` | n/a   | Glow halos, breathing aura                 |
| `--sky-mist`    | `oklch(0.82 0.12 250 / 0.55)` | n/a | Blue dove halo                             |

WCAG verdicts (computed by `scripts/wcag_contrast.mjs`):

- ink-soft on pearl → 10.82 AAA ✅
- pearl on sapphire → 14.53 AAA ✅
- gold-bright on sapphire → 7.59 AAA ✅ (large display gold OK on dark)
- gold-deep on pearl → 3.24 → **AA-Large only**, never use for body copy
- sapphire on pearl → 14.53 AAA ✅

Rule: **Never use gold for body text.** Reserve gold for hairlines,
ornaments, and ≥24px display headings, otherwise contrast will fail.

## Typography

- Display serif (Latin): `Cormorant Garamond` (Google Fonts), weights 400/500/600/700.
- Display serif (CJK): `Noto Serif TC`, weights 400/500/600/700.
- Body sans (UI / form): `Inter`, weights 400/500/600.
- Mono / metadata small caps: same Inter, `letter-spacing: 0.3em; text-transform: uppercase;`.

Letter-spacing scale:

| Use                         | letter-spacing |
| --------------------------- | -------------- |
| Hero h1 (Latin display)     | `0.10em`       |
| Hero h1 (CJK display)       | `0.14em`       |
| Section title h2            | `0.08em–0.12em`|
| Eyebrow / small caps        | `0.30em`       |
| Body copy                   | `normal`       |

## Spacing & Radius

- Section vertical breathe: `py-20 md:py-28`
- Card padding: `p-8 md:p-10`
- Card radius: `rounded-[2.25rem]` (or `2.5rem` for hero card)
- Button radius: `rounded-full` for primary CTA, `rounded-[1.25rem]` for blocky utilities

## Shadow Recipes

```css
/* Floating card on pearl */
box-shadow:
  0 1px 0 oklch(1 0 0 / 0.7) inset,
  0 12px 32px -16px oklch(0.62 0.145 68 / 0.18),
  0 28px 60px -32px oklch(0.32 0.14 275 / 0.18);

/* Sapphire CTA */
box-shadow:
  0 0 0 1px oklch(0.78 0.13 75 / 0.6) inset,
  0 8px 18px -8px oklch(0.18 0.10 285 / 0.5);
```

## Motion

- Logo halo breathe: 4.5s ease-in-out infinite (blue) + 7s with `-2s` delay (gold). Errors: never sync; always offset.
- Card breathe: `letter-spacing` 0.06em ↔ 0.07em over 9s.
- Reveal-up: `translateY(24px) → 0` + `opacity 0 → 1`, 700ms cubic-bezier(0.22, 1, 0.36, 1), staggered 80ms per item.
- Shimmer (button gold edge): 4s linear infinite, mask via conic-gradient.
- Ripple (gold): 700ms ease-out scale 0 → 2.4 + opacity 1 → 0.

`prefers-reduced-motion: reduce` MUST disable: logo breathe, card breathe,
shimmer, ripple, parallax. Reveal-up should fall back to instant `opacity: 1`.
