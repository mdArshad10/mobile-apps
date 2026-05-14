---
name: Zenith Note
colors:
  surface: '#f9f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f9f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f5'
  surface-container: '#eeeef0'
  surface-container-high: '#e8e8ea'
  surface-container-highest: '#e2e2e4'
  on-surface: '#1a1c1d'
  on-surface-variant: '#454652'
  inverse-surface: '#2f3132'
  inverse-on-surface: '#f0f0f2'
  outline: '#767684'
  outline-variant: '#c6c5d5'
  surface-tint: '#4854bb'
  primary: '#4450b7'
  on-primary: '#ffffff'
  primary-container: '#5e6ad2'
  on-primary-container: '#fdfaff'
  inverse-primary: '#bdc2ff'
  secondary: '#5f5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2dfde'
  on-secondary-container: '#636262'
  tertiary: '#834f00'
  on-tertiary: '#ffffff'
  tertiary-container: '#a56500'
  on-tertiary-container: '#fffaf8'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dfe0ff'
  primary-fixed-dim: '#bdc2ff'
  on-primary-fixed: '#000965'
  on-primary-fixed-variant: '#2e3aa2'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1b1c1c'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#ffddbb'
  tertiary-fixed-dim: '#ffb867'
  on-tertiary-fixed: '#2b1700'
  on-tertiary-fixed-variant: '#673d00'
  background: '#f9f9fb'
  on-background: '#1a1c1d'
  surface-variant: '#e2e2e4'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1.2'
  code:
    fontFamily: jetbrainsMono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  xxl: 48px
  container-padding: 24px
  gutter: 16px
---

## Brand & Style
The design system is centered on the concept of "Digital Silence." It prioritizes content over chrome, utilizing a **Minimalist** design style that emphasizes clarity, intentional whitespace, and a reduction of visual noise. The goal is to create a "Zen-like" environment where the user’s thoughts are the primary focus.

The aesthetic avoids all decorative trends like gradients or heavy shadows, opting instead for a flat, structural approach that feels architectural and permanent. It targets users who value focus, productivity, and a distraction-free writing experience.

## Colors
The palette is strictly functional. In **Light Mode**, the interface uses a crisp white base with subtle gray borders to define structure without adding weight. Text uses a deep charcoal for high legibility without the harshness of pure black.

In **Dark Mode**, the system shifts to an "Obsidian" theme, using a near-black background to minimize eye strain. Borders transition to a muted slate.

The **Primary Accent** is a soft, refined indigo used sparingly for high-priority actions, such as creating a new note or indicating an active state. All other interactions rely on grayscale transitions.

## Typography
This design system utilizes **Inter** for all UI and editorial content due to its exceptional legibility and neutral, modern character. For code snippets or technical notes, **JetBrains Mono** is employed to maintain the technical precision of the system.

Typographic hierarchy is established through weight and scale rather than color. Body text is set with generous line-height (1.6) to ensure comfortable long-form reading. Headlines use tighter tracking and heavier weights to provide clear entry points into content.

## Layout & Spacing
The layout follows a **Fluid Grid** model with a focus on generous interior margins. It uses an 8px spacing rhythm (with a 4px sub-step) to ensure consistent alignment.

- **Desktop:** A centered, single-column layout for the editor to minimize peripheral distraction, with a collapsible sidebar for navigation.
- **Mobile:** Full-width content with 16px horizontal safe-area margins.
- **Negative Space:** Empty states and margins should be exaggerated. If a component feels crowded, increase the padding to the next scale (e.g., from `lg` to `xl`).

## Elevation & Depth
Depth is communicated through **Low-contrast outlines** and subtle tonal shifts rather than shadows. 

- **Level 0 (Base):** The primary background color.
- **Level 1 (Surfaces):** Cards and navigation elements use a 1px solid border (`border_light` or `border_dark`). 
- **Level 2 (Overlays):** Modals or menus may use a very soft, diffused ambient shadow (0px 4px 20px, 5% opacity) only if necessary to separate them from the content layer.

Backdrop blurs (10px–20px) are used on navigation bars to maintain context while scrolling without creating a hard visual break.

## Shapes
The design system uses a **Rounded** shape language to soften the minimalist aesthetic and make the interface feel approachable. 

The standard corner radius is **8px** (0.5rem) for most components, including input fields and buttons. Larger containers, such as cards or modals, use **16px** (1rem). Small elements like tags or chips use a fully circular **pill** shape to differentiate them from interactive buttons.

## Components

### Buttons
- **Primary:** Solid `primary_color_hex` with white text. 8px radius. No gradient.
- **Secondary:** Transparent background with a 1px border. 
- **Ghost:** No background or border. Indigo text for actions, Charcoal for navigation.

### Input Fields
Inputs are minimal. Use a 1px border on all sides that darkens slightly on focus. Avoid icons inside the field unless they are essential for function (e.g., Search).

### Cards
Cards are used to represent note previews. They should be flat with a 1px border. On hover, the border color should shift to the primary accent or a darker neutral, but the card should not "lift" via shadows.

### Chips & Tags
Used for organizing notes. Small, 12px typography, pill-shaped, with a very subtle background fill (5% opacity of the primary color) and no border.

### Checkboxes & Radios
Custom-styled to be ultra-thin. When checked, they fill with the primary color. When unchecked, they are a simple 1px outline.

### The Editor
The core component. It should be entirely chrome-less. Toolbar options should only appear on text selection or via a subtle floating bar at the bottom of the viewport to keep the writing area "Zen."