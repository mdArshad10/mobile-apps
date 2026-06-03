---
name: Kinetic Guard
colors:
  surface: "#0b1326"
  surface-dim: "#0b1326"
  surface-bright: "#31394d"
  surface-container-lowest: "#060e20"
  surface-container-low: "#131b2e"
  surface-container: "#171f33"
  surface-container-high: "#222a3d"
  surface-container-highest: "#2d3449"
  on-surface: "#dae2fd"
  on-surface-variant: "#bdc9c6"
  inverse-surface: "#dae2fd"
  inverse-on-surface: "#283044"
  outline: "#889391"
  outline-variant: "#3e4947"
  surface-tint: "#80d5cb"
  primary: "#80d5cb"
  on-primary: "#003733"
  primary-container: "#0f766e"
  on-primary-container: "#a3faef"
  inverse-primary: "#006a63"
  secondary: "#4fdbc8"
  on-secondary: "#003731"
  secondary-container: "#04b4a2"
  on-secondary-container: "#003f38"
  tertiary: "#ffb690"
  on-tertiary: "#552100"
  tertiary-container: "#af4c00"
  on-tertiary-container: "#ffe6da"
  error: "#ffb4ab"
  on-error: "#690005"
  error-container: "#93000a"
  on-error-container: "#ffdad6"
  primary-fixed: "#9cf2e8"
  primary-fixed-dim: "#80d5cb"
  on-primary-fixed: "#00201d"
  on-primary-fixed-variant: "#00504a"
  secondary-fixed: "#71f8e4"
  secondary-fixed-dim: "#4fdbc8"
  on-secondary-fixed: "#00201c"
  on-secondary-fixed-variant: "#005048"
  tertiary-fixed: "#ffdbca"
  tertiary-fixed-dim: "#ffb690"
  on-tertiary-fixed: "#341100"
  on-tertiary-fixed-variant: "#783200"
  background: "#0b1326"
  on-background: "#dae2fd"
  surface-variant: "#2d3449"
typography:
  display-01:
    fontFamily: Inter
    fontSize: 72px
    fontWeight: "700"
    lineHeight: 80px
    letterSpacing: -0.02em
  display-02:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: "600"
    lineHeight: 56px
    letterSpacing: -0.01em
  heading-01:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: "700"
    lineHeight: 32px
  heading-02:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: "600"
    lineHeight: 28px
  body-01:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "400"
    lineHeight: 24px
  body-02:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 20px
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: "400"
    lineHeight: 16px
  badge:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: "700"
    lineHeight: 12px
  score-display:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: "700"
    lineHeight: 40px
  timer-label:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: "500"
    lineHeight: 20px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  gutter: 16px
  margin-mobile: 20px
---

## Brand & Style

The design system focuses on high-performance reliability and uncompromising safety. Targeting drivers who value precision and data-driven insights, the aesthetic evokes a sense of "mission control" through a sophisticated Dark Mode interface.

The style utilizes a **Corporate / Modern** foundation blended with **Glassmorphism** elements to indicate active states and real-time data overlays. The emotional response is one of calm authority, clarity under pressure, and technical excellence. High-contrast status colors are reserved for critical feedback, ensuring the most important information—the safety score—is always the visual anchor.

## Colors

This design system operates exclusively in a dark-themed environment to reduce glare and eye strain during night driving.

- **Primary & Secondary:** Teal tones represent stability and the "safety" aspect of the brand.
- **Surface Strategy:** Use Surface Container Low (`#131b2e`) or Surface Container (`#171f33`) for the main card elements, and Surface Container High (`#222a3d`) or Surface Container Highest (`#2d3449`) for interactive or hovered states.
- **Semantic Feedback:** Color is a functional tool here. Rating colors follow a strict mapping from green to red to provide instant cognitive recognition of driving performance levels.

## Typography

The typography system prioritizes legibility at a glance. **Inter** provides a neutral, highly readable foundation for all instructional and interface text.

**JetBrains Mono** is introduced as a functional specialty font. It is used exclusively for numeric data, such as speedometers, safety scores, and trip timers. The monospaced nature ensures that numbers do not "jump" or shift horizontally as they update in real-time, maintaining a stable visual field for the driver.

## Layout & Spacing

The layout follows a fluid-width model tailored for mobile devices. Given the context of use (potentially mounted on a dashboard), touch targets and spacing are amplified.

- **Grid:** A 4-column fluid mobile grid with 16px gutters.
- **Margins:** A minimum 20px safe area on left and right edges.
- **Touch Targets:** All interactive elements (buttons, toggles) must maintain a minimum height of 48px to ensure ease of use while stationary or in safe intervals.

## Elevation & Depth

Depth is expressed through **Tonal Layers** and **Subtle Glows**.

1. **Base:** The background layer is Background (`#0b1326`).
2. **Surface:** Cards and containers use Surface Container Low (`#131b2e`) or Surface Container (`#171f33`).
3. **Active States:** Elements that are "On" or "Tracking" utilize a subtle Primary Teal outer glow (`0px 0px 12px rgba(128, 213, 203, 0.3)`) to indicate vitality.
4. **Overlays:** Real-time alerts use semi-transparent background blurs (Backdrop Filter: Blur 12px) to float above the map or dashboard without completely obscuring the context.

## Shapes

The design system uses a pronounced roundedness to soften the technical nature of the app and make it feel more approachable and modern.

Standard components use a **0.5rem (8px)** radius, but primary dashboard cards and main action containers should utilize **rounded-xl (1.5rem / 24px)** to create a distinct, high-end "container" feel for critical data.

## Components

- **Buttons:** Primary buttons use solid Primary Container Teal (`#0f766e`) with On-Primary Container (`#a3faef`) text. Secondary buttons use a ghost style with a 1px border of Outline Variant (`#3e4947`).
- **Safety Gauges:** Circular indicators that use the semantic color mapping (Success to Danger) to visualize driving scores. The "Excellent" state should have a subtle green pulse animation.
- **Status Chips:** Small, high-contrast badges for "Braking," "Acceleration," and "Speeding." Use the Badge typography token and background colors matching the severity of the event.
- **Input Fields:** Minimalist design with Surface Container Low (`#131b2e`) background and an Outline Variant (`#3e4947`) border. On focus, the border transitions to Primary (`#80d5cb`) with a subtle glow.
- **Trip Cards:** Used in history views; they should feature a small map thumbnail with a 16px corner radius and clear typography for the safety score and trip duration.
- **Alerts:** Full-width banners for "Danger" or "Warning" events, using semi-transparent versions of the semantic colors with a heavy background blur to ensure the text remains readable.
