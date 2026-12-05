---
name: AssistifySteve
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0daee'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff3ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dfe9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#42474f'
  inverse-surface: '#273140'
  inverse-on-surface: '#ebf1ff'
  outline: '#737780'
  outline-variant: '#c3c6d0'
  surface-tint: '#38608f'
  primary: '#355e8d'
  on-primary: '#ffffff'
  primary-container: '#4f77a7'
  on-primary-container: '#fdfcff'
  inverse-primary: '#a2c9fe'
  secondary: '#595f65'
  on-secondary: '#ffffff'
  secondary-container: '#dde3ea'
  on-secondary-container: '#5f656b'
  tertiary: '#7a5509'
  on-tertiary: '#ffffff'
  tertiary-container: '#956e23'
  on-tertiary-container: '#fffbff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d3e4ff'
  primary-fixed-dim: '#a2c9fe'
  on-primary-fixed: '#001c38'
  on-primary-fixed-variant: '#1c4876'
  secondary-fixed: '#dde3ea'
  secondary-fixed-dim: '#c1c7ce'
  on-secondary-fixed: '#161c21'
  on-secondary-fixed-variant: '#41484d'
  tertiary-fixed: '#ffdeab'
  tertiary-fixed-dim: '#f0bf6c'
  on-tertiary-fixed: '#281900'
  on-tertiary-fixed-variant: '#5f4100'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
typography:
  display-lg:
    fontFamily: DM Sans
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: DM Sans
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: DM Sans
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.015em
  headline-lg-mobile:
    fontFamily: DM Sans
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: DM Sans
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: DM Sans
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: 20px
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  margin: 1.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system establishes a clear, practical, and dependable digital presence for a modern Virtual Assistant portfolio specializing in AI-assisted web and IT support for small businesses and solo providers. The interface is built to evoke immediate trust, operational competence, and calm efficiency—reassuring busy founders and solo practitioners that their technical workflows are in capable hands.

The aesthetic blends **Minimalism** with **Corporate / Modern** clarity. Generous whitespace frames every section, allowing concise copy, clean browser/code-window visuals, and connected-workflow diagrams to breathe. Restrained steel-blue accents guide the eye to primary actions without visual noise, while subtle 1px borders and crisp typographic hierarchy keep the experience grounded and utilitarian.

## Colors

The palette is anchored in a bright, high-clarity light mode (`#F7F9FC` canvas) paired with crisp white surfaces (`#FFFFFF`) and deep slate-navy ink (`#17212F`) for maximum legibility.

- **Primary (`#5980B1`):** A restrained steel-blue used for primary CTAs, active navigation states, focus rings, and key workflow highlights.
- **Secondary (`#DFE5EC`):** A cool ice-blue highlight reserved for subtle badge backgrounds, hover tints, and secondary container fills.
- **Neutral (`#17212F`):** Deep slate-navy for primary headings and body copy, paired with `#5F6B7A` for muted metadata and `#D8DEE7` for hairline 1px structural borders.
- **Semantic Status:** An emerald availability indicator (`#168A5B`) signals real-time booking readiness in the header or hero status pill.

For dark-mode contexts, the system inverts to an `#0A0A0A` canvas with `#141414` elevated surfaces, `#1F1F1F` borders, `#F5F5F5` primary text, `#878787` muted text, and `#34D399` availability indicators while preserving `#5980B1` as the primary accent.

## Typography

The typographic pairing balances approachable geometric structure with utilitarian precision. **DM Sans** handles all display and section headings with tight, confident tracking, while **Inter** delivers crisp, neutral readability across service descriptions, workflow steps, and UI labels.

- **Responsive Scaling:** Display and large headline roles (`display-lg`, `headline-lg`) step down cleanly to mobile-safe sizes (`32px` and `28px`) below the `768px` breakpoint to preserve above-the-fold balance.
- **Wordmark Treatment:** The primary brand wordmark pairs the geometric sans base with an italic serif accent for the personal name treatment, giving the portfolio a human, approachable signature without cluttering the UI.

## Layout & Spacing

The layout uses a **12-column fluid grid** constrained to a `1200px` maximum container width, ensuring generous outer whitespace on wide viewports while maintaining structured alignment for service cards, browser-window mockups, and workflow diagrams.

- **Desktop (`>= 1024px`):** 12 columns with `24px` (`1.5rem`) gutters and `48px` (`3rem`) outer section margins. Multi-column service grids and split hero-visual layouts span 6+6 or 4+4+4 columns.
- **Tablet (`768px – 1023px`):** 8 columns with `24px` gutters and `32px` outer margins. Split hero layouts stack vertically, and 3-column grids reflow to 2 columns.
- **Mobile (`< 768px`):** 4 columns with `16px` gutters and `24px` (`1.5rem`) outer margins. All multi-column cards and workflow steps stack into a single vertical flow with `space-lg` (`1.5rem`) vertical rhythm.

## Elevation & Depth

Hierarchy is communicated primarily through **low-contrast outlines** and subtle **tonal layering** rather than heavy drop shadows.

- **Surface Separation:** Primary cards, browser/code-window frames, and workflow containers sit on `#FFFFFF` surfaces against the `#F7F9FC` canvas, bounded by crisp `1px solid #D8DEE7` borders.
- **Interactive Lift:** Hovering over clickable service cards or portfolio items introduces a whisper-quiet ambient shadow (`0 4px 12px rgba(23, 33, 47, 0.05)`) paired with a subtle border shift toward `#5980B1`, signaling interactivity without breaking the flat, disciplined aesthetic.

## Shapes

The design system adopts a **Soft (`1`)** roundedness profile. Standard interactive elements—buttons, inputs, and badges—use a crisp `0.25rem` (`4px`) radius, while larger containers such as service cards, browser-window frames, and modal dialogs step up to `0.5rem` (`8px`) (`rounded-lg`) or `0.75rem` (`12px`) (`rounded-xl`). This restrained curvature feels modern and approachable while preserving the technical precision expected of an IT and web support portfolio.

## Components

All components adhere to the `1px` border discipline, `#5980B1` primary accent, and `0.25rem`–`0.5rem` radius scale.

- **Buttons:** Primary buttons use `#5980B1` fill with `#FFFFFF` label text (`label-md`), `0.25rem` radius, and `10px 18px` padding. Secondary buttons use `#FFFFFF` fill, `1px solid #D8DEE7` border, and `#17212F` text, shifting to `#DFE5EC` on hover.
- **Chips & Status Badges:** Availability pills pair a `6px` `#168A5B` dot with `label-sm` text inside a `#FFFFFF` or `#DFE5EC` pill (`9999px` radius) bordered by `1px solid #D8DEE7`. Technology and service tags use `#DFE5EC` backgrounds with `#17212F` text and `0.25rem` radius.
- **Cards & Browser-Window Visuals:** Service and case-study cards use `#FFFFFF` backgrounds, `1px solid #D8DEE7` borders, `0.5rem` radius, and `space-lg` (`1.5rem`) internal padding. Browser/code-window mockups feature a minimal `32px` top chrome bar with three muted `8px` window dots and a `1px` bottom divider.
- **Lists & Connected Workflows:** Step-by-step IT/automation workflows connect compact `0.5rem`-rounded nodes with `1px` `#D8DEE7` connector lines and directional arrows, keeping complex technical processes scannable.
- **Input Fields, Checkboxes & Radio Buttons:** Form inputs use `#FFFFFF` fill, `1px solid #D8DEE7` border, `0.25rem` radius, and `10px 12px` padding, transitioning to a `2px` `#5980B1` focus ring. Checkboxes and radio buttons use `1px solid #D8DEE7` borders and fill with `#5980B1` when selected.