# Sneller Snow & Grounds: Brand Brief for AI Assistants

> **Claude / AI assistant:** This file defines the visual brand for this project. Read it fully before writing any UI. Follow it exactly. If a request conflicts with this file, ask before deviating.
>
> Master source: the `sneller-brand` repo (`shared/src/styles/tokens.css` and `signature.css`, mirrored in `tokens.json`). Brief version: **2026.4**. New projects should start from that repo's scaffolder (`npx github:snellersg/sneller-brand next my-app`), which installs all of this for you.

---

## Your setup checklist

When you start in an existing project, do these in order:

1. **Detect the stack** (Tailwind v4/v3, plain CSS, a CMS, etc.) and tell me what you found.
2. **Install the theme.** Put the CSS in [Theme CSS](#theme-css) into the project's global stylesheet. It's written for Tailwind v4; adapt it to the stack but keep every value the same.
   - Tailwind v3: map the roles in `theme.extend.colors` (`primary: "var(--primary)"`), `fontFamily`, `borderRadius` (2px for `sm` to `xl`) and `borderWidth` (`DEFAULT: "1.5px"`).
   - Plain CSS: keep the `:root` blocks, turn the `@utility` rules into classes, and drop the `@theme`, `@custom-variant` and `@apply` parts.
3. **Load the fonts** with the Google Fonts link below, or `next/font` in a Next.js project, and set `--ssg-font-sans`, `--ssg-font-display` and `--ssg-font-mono` to the loaded family names.
4. **Summarize** what you changed and wait for my confirmation before you build pages.

## Hard rules

- **Use roles, not raw colors.** Style with `primary`, `background`, `muted-foreground` and the other role variables. Don't write hex values inline in components, and don't use `--ssg-*` tokens in components.
- **Stay in the palette.** No new colors, and no Tailwind default palette colors (blue-500, gray-700 and so on). If something truly needs a new color, ask me first.
- **Sharp corners.** Every radius step is 2px. Only pills and avatars are round. No large radii.
- **Flat, with borders that read.** Borders are 1.5px; 2px for emphasis. No shadows. No corner-tick decorations.
- **Keep it compact.** Controls are 36px tall, and 14px is the default text size inside the UI. Save 16px for long-form reading. See [Sizing](#sizing).
- **Keep to the spacing scale:** 4, 6, 8, 12, 16, 24, 32, 48 or 64px only.
- **Don't let blue take over.** Sneller Blue covers about 15% of a layout, Rock Salt about 5%, neutrals the rest.
- **Accessibility:**
  - White on Sneller Blue (3.4:1) is allowed only for text **16px bold or larger** and for UI elements. So buttons filled with Sneller Blue keep 16px bold labels even though other buttons use 14px.
  - Never set small body text in Sneller Blue. Inline links keep the text color with a thick Sneller Blue underline (`link`).
  - Warning amber and success green always get dark text.
  - On `muted` fills, set small text in `secondary-foreground` (Storm Charcoal). Steel Blade on Winter Frost is 4.4:1, so `muted-foreground` there is for large text and icons only.
  - Never remove focus outlines. Use a 2px Sneller Blue outline with a 2px offset.
- **Fonts:** Roboto 600 for headings (700 for the hero line) with tight letter-spacing. Lato 400 for body text, Lato 700 for buttons and labels (Lato has no 500 or 600). JetBrains Mono for eyebrows, section numbers and code.
- **Footer:** credit the business: "© Sneller Snow & Grounds".

---

## Palette

| Name | Token | Hex | Role |
|---|---|---|---|
| Sneller Blue | `--ssg-sneller-blue` | `#0A94D5` | Primary, link underlines, focus ring, in light and dark |
| Rock Salt | `--ssg-rock-salt` | `#DDC6A6` | Earth-tone accent: highlight panels, featured cards, badges, hover fills |
| Midnight Asphalt | `--ssg-midnight-asphalt` | `#121820` | Text on light · background on dark · text on Rock Salt, green and amber |
| Storm Charcoal | `--ssg-storm-charcoal` | `#2F3944` | Secondary text · surfaces on dark |
| Steel Blade | `--ssg-steel-blade` | `#5B6775` | Muted text, input borders on light, borders on dark |
| Steel Blade on dark | `--ssg-steel-blade-light` | `#8A96A8` | Input borders and charts on dark |
| Winter Frost | `--ssg-winter-frost` | `#D9E1EA` | Borders, dividers, muted fills |
| Snow Drift | `--ssg-snow-drift` | `#F7FAFC` | Page background (light) |
| Blizzard White | `--ssg-blizzard-white` | `#FFFFFF` | Cards and surfaces (light) |
| Success | `--ssg-green` | `#16A249` | Confirmations (dark text) |
| Warning | `--ssg-amber` | `#F59F0A` | Caution (dark text) |
| Error | `--ssg-red` · on dark `--ssg-red-light` | `#B51C1C` · `#F26464` | Errors, destructive actions |

**Roles:** `background`, `foreground`, `surface`, `muted`, `border`, `input`, `ring`, `primary`, `secondary`, `accent`, `success`, `warning`, `danger`, each fill with a `-foreground`. Their light and dark values are in the Theme CSS.

**Chart order:** Sneller Blue, Rock Salt, Storm Charcoal, Steel Blade, Winter Frost.

## Typography

| Style | Size / line height | Font | Tailwind |
|---|---|---|---|
| Display | 36 / 40, 48 / 48 from `lg` | Roboto 700 | `text-4xl lg:text-5xl tracking-tight text-balance` |
| H1 (page title) | 24 / 32 | Roboto 600 | `text-2xl tracking-tight` |
| H2 (section) | 20 / 28 | Roboto 600 | `text-xl tracking-tight` |
| H3 (card title) | 16 / 16 | Roboto 600 | `text-base leading-none` |
| H4–H6 | 14 / 20 | Roboto 600 | `text-sm` |
| Prose | 16 / 28 | Lato 400 | `text-base leading-7` |
| UI text | 14 / 20 | Lato 400 | `text-sm` |
| Description | 14 / 20 | Lato 400, `muted-foreground` | `text-sm text-muted-foreground` |
| Label | 14 / 14 | Lato 700 | `text-sm font-bold leading-none` |
| Eyebrow | 12 / 16, uppercase, tracked | JetBrains Mono 500, `primary` | `eyebrow` utility |
| Button | 14 / 20 (16 / 24 on Sneller Blue) | Lato 700 | `text-sm` / `text-base` |
| Caption | 12 / 16 | Lato 400, `muted-foreground` | `text-xs text-muted-foreground` |

Keep prose to about 65 characters per line (`max-w-prose`).

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500&family=Lato:wght@400;700&family=Roboto:wght@600;700&display=swap" rel="stylesheet">
```

## Sizing

Controls share one height per size so they line up in a row.

| Control | Small | Default | Large |
|---|---|---|---|
| Button | 32px tall, 12px side padding, 6px gap | 36px, 16px padding, 8px gap | 40px, 24px padding |
| Icon button | 32 × 32 | 36 × 36 | 40 × 40 |
| Input / select | | 36px, 12px side padding | |
| Icons inside controls | 16px | 16px | 16px |

Inputs use 16px text on phones and 14px from `md` up (`text-base md:text-sm`): below 16px, iOS zooms in on focus.

**Layout rhythm:** page container `max-w-5xl` with 16px side padding (24px from `sm`). Between page sections, 48px (64px from `sm`). Inside a card, 24px padding and 24px between header, content and footer; 6px between a card title and its description. Between form fields, 24px; label to input, 8px. Between items in a group, 8px or 16px.

## Components

| Component | Recipe |
|---|---|
| Primary button | `primary` fill, `primary-foreground` text, Lato 700 16px, 2px radius, 36px tall. On hover, 90% opacity; `press` spring |
| Outline button | 1.5px `input` border, `background` fill, Lato 700 14px. On hover, `accent` fill |
| Secondary / ghost button | `secondary` fill or none; Lato 700 14px, 2px radius, 36px tall. On hover, `accent` fill |
| Input | `background` fill, 1.5px `input` border, 2px radius, 36px tall |
| Card | `surface` fill, 1.5px `border`, 2px radius, 24px padding, no shadow |
| Featured card | Card with a `primary` border, or a solid `accent` fill for a highlight panel |
| Status badge | `success` / `warning` / `danger` / `accent` fill with its `-foreground` text. 12px Lato 700, 2px radius, 2px × 8px padding |
| Alert | Same fills as badges, 2px radius, 12px × 16px padding, 14px text |
| Eyebrow | `eyebrow` utility: JetBrains Mono 12px uppercase in `primary`, above a heading |
| Lists | Bullet markers in `primary` |

---

## Theme CSS

This is the canonical theme: `tokens.css` followed by `signature.css` from the sneller-brand repo (`npm run theme -- --write` regenerates this block). It's Tailwind v4 CSS; adapt the syntax to the stack you're working in, but don't change any values.

<!-- theme-css:start -->
```css
/*
 * Sneller Snow & Grounds design tokens: the colors.
 * Shape, type, borders, motion and the signature details live in signature.css.
 *
 * Two tiers, like Polaris (--p-*) or Carbon (--cds-*):
 *   --ssg-*  Sneller's values: the named brand palette and the role defaults built from it.
 *            Namespaced with Sneller Snow & Grounds' initials. Don't use them in components.
 *   --*      role names (--primary, --surface, ...) that components and Tailwind use.
 *            Each one points at its --ssg- value.
 *
 * tokens.json (repo root) mirrors these values for design tools and non-code use. Change
 * both together; `npm test` fails if they drift.
 *
 * Components use role utilities (bg-primary, text-muted-foreground, border-border, ...),
 * never raw hex values, Tailwind palette colors (bg-blue-600) or --ssg- tokens directly.
 *
 * Each role is light-dark(<light>, <dark>). Every pair listed in docs/DESIGN.md meets
 * its WCAG target; re-check contrast when you change them (npm run contrast).
 *
 * Theme: follows the OS by default. data-theme="light" | "dark" on <html>
 * (set by the theme toggle) overrides it.
 */

:root {
  color-scheme: light dark;

  /* Roles: the public names. Components and Tailwind use only these. */
  --background: var(--ssg-background);
  --foreground: var(--ssg-foreground);
  --surface: var(--ssg-surface);
  --surface-foreground: var(--ssg-surface-foreground);
  --muted: var(--ssg-muted);
  --muted-foreground: var(--ssg-muted-foreground);
  --border: var(--ssg-border);
  --input: var(--ssg-input);
  --ring: var(--ssg-ring);
  --primary: var(--ssg-primary);
  --primary-foreground: var(--ssg-primary-foreground);
  --secondary: var(--ssg-secondary);
  --secondary-foreground: var(--ssg-secondary-foreground);
  --accent: var(--ssg-accent);
  --accent-foreground: var(--ssg-accent-foreground);
  --success: var(--ssg-success);
  --success-foreground: var(--ssg-success-foreground);
  --warning: var(--ssg-warning);
  --warning-foreground: var(--ssg-warning-foreground);
  --danger: var(--ssg-danger);
  --danger-foreground: var(--ssg-danger-foreground);

  /* Sneller values, signed with Sneller Snow & Grounds' initials. */
  --ssg-signature: "Sneller Snow & Grounds";

  /* Brand palette: the named Sneller colors. */
  --ssg-sneller-blue: #0a94d5; /* primary */
  --ssg-rock-salt: #ddc6a6; /* earth-tone accent */
  --ssg-midnight-asphalt: #121820;
  --ssg-storm-charcoal: #2f3944;
  --ssg-steel-blade: #5b6775;
  --ssg-steel-blade-light: #8a96a8; /* Steel Blade on dark backgrounds */
  --ssg-winter-frost: #d9e1ea;
  --ssg-snow-drift: #f7fafc;
  --ssg-blizzard-white: #ffffff;
  --ssg-green: #16a249;
  --ssg-amber: #f59f0a;
  --ssg-red: #b51c1c;
  --ssg-red-light: #f26464; /* red on dark backgrounds */

  /* Role defaults, built from the palette. */
  --ssg-background: light-dark(var(--ssg-snow-drift), var(--ssg-midnight-asphalt));
  --ssg-foreground: light-dark(var(--ssg-midnight-asphalt), var(--ssg-snow-drift));
  --ssg-surface: light-dark(var(--ssg-blizzard-white), var(--ssg-storm-charcoal));
  --ssg-surface-foreground: var(--ssg-foreground);
  --ssg-muted: light-dark(var(--ssg-winter-frost), var(--ssg-storm-charcoal));
  --ssg-muted-foreground: light-dark(var(--ssg-steel-blade), var(--ssg-winter-frost));
  --ssg-border: light-dark(var(--ssg-winter-frost), var(--ssg-steel-blade));
  --ssg-input: light-dark(var(--ssg-steel-blade), var(--ssg-steel-blade-light));
  --ssg-ring: var(--ssg-sneller-blue);
  --ssg-primary: var(--ssg-sneller-blue);
  --ssg-primary-foreground: var(--ssg-blizzard-white);
  --ssg-secondary: light-dark(var(--ssg-blizzard-white), var(--ssg-storm-charcoal));
  --ssg-secondary-foreground: light-dark(var(--ssg-storm-charcoal), var(--ssg-winter-frost));
  --ssg-accent: var(--ssg-rock-salt);
  --ssg-accent-foreground: var(--ssg-midnight-asphalt);

  /* Status colors. */
  --ssg-success: var(--ssg-green);
  --ssg-success-foreground: var(--ssg-midnight-asphalt);
  --ssg-warning: var(--ssg-amber);
  --ssg-warning-foreground: var(--ssg-midnight-asphalt);
  --ssg-danger: light-dark(var(--ssg-red), var(--ssg-red-light));
  --ssg-danger-foreground: light-dark(var(--ssg-blizzard-white), var(--ssg-midnight-asphalt));
}

:root[data-theme="light"] {
  color-scheme: light;
}

:root[data-theme="dark"] {
  color-scheme: dark;
}

/* For the rare case a token can't express something. Prefer adding a token. */
@custom-variant dark {
  &:where([data-theme="dark"], [data-theme="dark"] *) {
    @slot;
  }
  @media (prefers-color-scheme: dark) {
    &:where(:root:not([data-theme="light"]), :root:not([data-theme="light"]) *) {
      @slot;
    }
  }
}

@theme inline {
  --color-background: var(--background);
  --color-foreground: var(--foreground);
  --color-surface: var(--surface);
  --color-surface-foreground: var(--surface-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
  --color-border: var(--border);
  --color-input: var(--input);
  --color-ring: var(--ring);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-secondary: var(--secondary);
  --color-secondary-foreground: var(--secondary-foreground);
  --color-accent: var(--accent);
  --color-accent-foreground: var(--accent-foreground);
  --color-success: var(--success);
  --color-success-foreground: var(--success-foreground);
  --color-warning: var(--warning);
  --color-warning-foreground: var(--warning-foreground);
  --color-danger: var(--danger);
  --color-danger-foreground: var(--danger-foreground);
}

/*
 * Sneller signature layer: type, shape, borders, motion and the small details that
 * make a site read as Sneller Snow & Grounds. Colors come from tokens.css.
 *
 * Don't change this per project. If a page truly needs a different shape or font,
 * override the variable in the project's global CSS and note why.
 */

@theme inline {
  /* Type: Roboto for headings (display), Lato for body and UI text, JetBrains Mono
     for eyebrows, section numbers, labels and code. Projects load the fonts and set
     --ssg-font-* to the loaded family names. */
  --font-sans: var(--ssg-font-sans, "Lato"), system-ui, sans-serif;
  --font-mono: var(--ssg-font-mono, "JetBrains Mono"), ui-monospace, "SFMono-Regular", monospace;
  --font-display: var(--ssg-font-display, "Roboto"), system-ui, sans-serif;
}

/* Sneller signature values, named with Sneller Snow & Grounds' initials. The @theme
   block below maps Tailwind's names onto them, so `rounded-md`, `border` and
   `ease-spring` all resolve to a --ssg- value underneath. */
:root {
  /* Shape: sharp. Every corner gets the same 2px hint; only pills and avatars
     (rounded-full) stay round. */
  --ssg-radius: 2px;
  --ssg-radius-sm: var(--ssg-radius); /* badges, small controls */
  --ssg-radius-md: var(--ssg-radius); /* buttons, inputs */
  --ssg-radius-lg: var(--ssg-radius); /* alerts, popovers */
  --ssg-radius-xl: var(--ssg-radius); /* cards, dialogs */

  /* Borders: a touch heavier than the usual hairline, so edges read clearly.
     `border` is 1.5px; `border-2` is there for emphasis. */
  --ssg-border-width: 1.5px;

  /* Motion: snappy. A slight overshoot on interactions, a long ease-out for entrances. */
  --ssg-ease-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --ssg-ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
}

@theme {
  --radius: var(--ssg-radius);
  --radius-sm: var(--ssg-radius-sm);
  --radius-md: var(--ssg-radius-md);
  --radius-lg: var(--ssg-radius-lg);
  --radius-xl: var(--ssg-radius-xl);
  --default-border-width: var(--ssg-border-width);
  --ease-spring: var(--ssg-ease-spring);
  --ease-out-expo: var(--ssg-ease-out-expo);
}

@layer base {
  html {
    @apply bg-background font-sans text-foreground antialiased;
  }

  h1,
  h2,
  h3,
  h4 {
    @apply font-display font-semibold tracking-tight;
  }

  ::selection {
    @apply bg-primary text-primary-foreground;
  }

  :focus-visible {
    @apply outline-2 outline-offset-2 outline-ring;
  }

  * {
    @apply border-border;
  }
}

/* Signature details. Use them the same way on every project. */

/* Small mono label above a heading: <p class="eyebrow">Case study</p> */
@utility eyebrow {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  line-height: var(--text-xs--line-height);
  font-weight: var(--font-weight-medium);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--color-primary);
}

/* Section index: <span class="section-num">01</span> before a section title. */
@utility section-num {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  font-weight: var(--font-weight-medium);
  font-variant-numeric: tabular-nums;
  color: var(--color-primary);

  &::after {
    content: " /";
    color: var(--color-muted-foreground);
  }
}

/* Text link: thick brand underline that tightens on hover. */
@utility link {
  font-weight: var(--font-weight-medium);
  text-decoration-line: underline;
  text-decoration-color: var(--color-primary);
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
  transition:
    text-underline-offset 250ms var(--ease-spring),
    color 150ms;

  &:hover {
    text-underline-offset: 2px;
  }
}

/* Interactive controls: quick spring on hover and press. */
@utility press {
  transition-property: color, background-color, border-color, transform;
  transition-duration: 200ms;
  transition-timing-function: var(--ease-spring);

  &:active {
    transform: scale(0.97);
    transition-duration: 80ms;
  }

  @media (prefers-reduced-motion: reduce) {
    transition-property: color, background-color, border-color;

    &:active {
      transform: none;
    }
  }
}
```
<!-- theme-css:end -->

### Dark mode

Every role already holds its light and dark value through `light-dark()`, and the page follows the visitor's OS setting. Set `data-theme="light"` or `"dark"` on `<html>` to force one (that's what a theme toggle does). Don't write `dark:` classes.
