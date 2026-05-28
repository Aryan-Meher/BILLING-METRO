---
name: Metro Terminal
colors:
  surface: '#10131a'
  surface-dim: '#10131a'
  surface-bright: '#363941'
  surface-container-lowest: '#0b0e15'
  surface-container-low: '#191b23'
  surface-container: '#1d2027'
  surface-container-high: '#272a31'
  surface-container-highest: '#32353c'
  on-surface: '#e1e2ec'
  on-surface-variant: '#c2c6d6'
  inverse-surface: '#e1e2ec'
  inverse-on-surface: '#2e3038'
  outline: '#8c909f'
  outline-variant: '#424754'
  surface-tint: '#adc6ff'
  primary: '#adc6ff'
  on-primary: '#002e6a'
  primary-container: '#4d8eff'
  on-primary-container: '#00285d'
  inverse-primary: '#005ac2'
  secondary: '#6bd8cb'
  on-secondary: '#003732'
  secondary-container: '#29a195'
  on-secondary-container: '#00302b'
  tertiary: '#ffb786'
  on-tertiary: '#502400'
  tertiary-container: '#df7412'
  on-tertiary-container: '#461f00'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#89f5e7'
  secondary-fixed-dim: '#6bd8cb'
  on-secondary-fixed: '#00201d'
  on-secondary-fixed-variant: '#005049'
  tertiary-fixed: '#ffdcc6'
  tertiary-fixed-dim: '#ffb786'
  on-tertiary-fixed: '#311400'
  on-tertiary-fixed-variant: '#723600'
  background: '#10131a'
  on-background: '#e1e2ec'
  surface-variant: '#32353c'
typography:
  display-lg:
    fontFamily: Geist
    fontSize: 48px
    fontWeight: '600'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Geist
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Geist
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
    letterSpacing: '0'
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
    letterSpacing: '0'
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
    letterSpacing: '0'
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: '0'
  label-md:
    fontFamily: Geist
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  headline-lg-mobile:
    fontFamily: Geist
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 40px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style

The design system is engineered for high-velocity financial operations, blending the rigorous precision of enterprise accounting with the frictionless aesthetic of modern developer tools. It targets business owners and accountants who prioritize speed and clarity over decorative flair. 

The visual style is **Modern Corporate with a Minimalist lean**, heavily inspired by high-end dashboard interfaces. It utilizes a "Layered Dark" approach, where depth is communicated through subtle tonal shifts rather than heavy shadows. The aesthetic is clean, structured, and intentional, evoking a sense of calm reliability during complex billing tasks. Every pixel is dedicated to data legibility and task completion.

## Colors

The palette is rooted in a "Zinc" grayscale to maintain a premium, neutral foundation. 

- **Primary (Electric Blue):** Reserved for primary actions, focus states, and progress indicators. It provides a high-contrast focal point against the dark background.
- **Secondary (Teal):** Used sparingly for "Success" states, paid invoice badges, and positive financial trends.
- **Surface Strategy:** We use a hierarchical dark scale. The base layer is `#09090B`. Elevated containers like cards and sidebars use `#18181B`. Elements that need to pop (like tooltips or active inputs) use `#27272A`.
- **Typography:** Headlines are pure, crisp white for maximum impact. Body text is muted to reduce eye strain during long sessions of data entry.

## Typography

This design system uses **Geist** for its technical precision and exceptional legibility in data-dense environments. 

The hierarchy is built on a tight scale to ensure that even complex GST tables remain readable. **Display** sizes are used exclusively for dashboard overviews (e.g., Total Revenue). **Labels** use a slight tracking (letter spacing) increase and medium weight to distinguish them from editable data. On mobile devices, headline sizes are scaled down by approximately 15% to preserve screen real estate for billing tables.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid hybrid grid**. The main content area is capped at 1440px to prevent line lengths from becoming unreadable on ultrawide monitors, while the sidebar remains fixed at 280px.

- **Grid:** A 12-column grid is used for dashboard widgets, while a single-column focused layout is used for invoice creation screens to minimize distractions.
- **Spacing Rhythm:** We utilize a 4px base unit. Component internal padding should favor the 16px (md) or 24px (lg) increments to create the "Apple-level" breathing room.
- **Responsive Behavior:** On tablet, the sidebar collapses into a rail. On mobile, all containers switch to a 100% width stack with 16px side margins.

## Elevation & Depth

In this dark-mode ecosystem, depth is achieved through **Tonal Elevation** rather than traditional shadows. 

1.  **Level 0 (Base):** `#09090B` - The canvas.
2.  **Level 1 (Card/Surface):** `#18181B` with a subtle `1px` solid border of `#27272A`.
3.  **Level 2 (Overlay/Modal):** `#18181B` with a soft, diffused glow shadow (Color: `#000000`, Alpha: 0.5, Blur: 40px).

To create a premium feel, use a "Inner Stroke" technique for buttons and cards: a top-edge 1px highlight (white at 0.05 opacity) simulates light hitting the edge of the element, giving it a tactile, physical presence.

## Shapes

The shape language is sophisticated and friendly, utilizing **Level 2 (Rounded)** settings. 

- **Components:** Standard buttons and inputs use a 0.5rem (8px) radius.
- **Containers:** Large cards and dashboard widgets use a 1rem (16px) radius to create a distinct "nested" look.
- **Selection:** Active states in navigation use a 0.5rem radius to match buttons, maintaining a cohesive language across the UI.

## Components

### Buttons
Primary buttons use the Electric Blue background with white text. They should include a subtle `0 0 15px 0` outer glow using the primary color at 20% opacity on hover. Secondary buttons are ghost-style with a subtle border.

### Input Fields
Inputs are the heart of a billing system. They feature a `#18181B` background. On focus, the border transitions to the Primary Blue, accompanied by a subtle `2px` outer ring glow. Labels are always positioned above the input in `label-md` style.

### Data Tables
Tables are minimalist. No vertical borders. Horizontal borders use `#27272A`. Rows feature a subtle background color shift on hover (`#1E1E21`) and a 200ms transition. Numeric data (GST amounts, Totals) should use tabular lining figures for alignment.

### Chips/Badges
Badges for "Paid," "Pending," or "Overdue" use a low-opacity background of their respective status color (e.g., Teal for Paid) with a high-contrast foreground text. They use a pill-shape (999px) radius.

### Cards
Dashboard cards should have a `padding: 24px` to ensure generous whitespace. Use the Level 1 elevation strategy (Tonal surface + subtle border).

### Transitions
Use staggered entrance animations for dashboard widgets. Page transitions should be a 300ms "Fade + Slide Up" (Y: 10px to 0) to give a sense of fluid, high-performance software.