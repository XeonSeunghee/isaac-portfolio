---
name: Technical Manual Aesthetic
colors:
  surface: '#f9f9f9'
  surface-dim: '#dadada'
  surface-bright: '#f9f9f9'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f3f4'
  surface-container: '#eeeeee'
  surface-container-high: '#e8e8e8'
  surface-container-highest: '#e2e2e2'
  on-surface: '#1a1c1c'
  on-surface-variant: '#444933'
  inverse-surface: '#2f3131'
  inverse-on-surface: '#f0f1f1'
  outline: '#747a60'
  outline-variant: '#c4c9ac'
  surface-tint: '#506600'
  primary: '#506600'
  on-primary: '#ffffff'
  primary-container: '#ccff00'
  on-primary-container: '#5b7300'
  inverse-primary: '#abd600'
  secondary: '#5e5e5e'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e2'
  on-secondary-container: '#646464'
  tertiary: '#5e5e5e'
  on-tertiary: '#ffffff'
  tertiary-container: '#eeecec'
  on-tertiary-container: '#6a6a6a'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#c3f400'
  primary-fixed-dim: '#abd600'
  on-primary-fixed: '#161e00'
  on-primary-fixed-variant: '#3c4d00'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c6'
  on-secondary-fixed: '#1b1b1b'
  on-secondary-fixed-variant: '#474747'
  tertiary-fixed: '#e4e2e2'
  tertiary-fixed-dim: '#c7c6c6'
  on-tertiary-fixed: '#1b1c1c'
  on-tertiary-fixed-variant: '#464747'
  background: '#f9f9f9'
  on-background: '#1a1c1c'
  surface-variant: '#e2e2e2'
typography:
  headline-xl:
    fontFamily: JetBrains Mono
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.04em
  headline-lg:
    fontFamily: JetBrains Mono
    fontSize: 32px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: JetBrains Mono
    fontSize: 24px
    fontWeight: '700'
    lineHeight: '1.2'
  body-lg:
    fontFamily: JetBrains Mono
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.5'
  body-md:
    fontFamily: JetBrains Mono
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.6'
  label-bold:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1'
  label-mono:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: '1'
    letterSpacing: 0.05em
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: '1.4'
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  gutter: 20px
  margin-mobile: 16px
  margin-desktop: 40px
---

## Brand & Style

The design system is built on the aesthetic of vintage technical documentation and early computing interfaces, reimagined for high-performance modern software. The personality is utilitarian, precise, and unapologetically functional. It targets developers, data engineers, and power users who value information density and clarity over decorative flourishes.

The style is a **Light-Mode Brutalist** approach. It utilizes a high-contrast monochrome foundation to evoke the feeling of a printed manual or a high-resolution terminal. The interface relies on structural hierarchy, thick borders, and a singular high-visibility accent color to guide the eye through complex data sets. By removing textures and dithering, the design system achieves a "Clinical Retro" look—clean, sharp, and highly legible.

## Colors

The palette is strictly limited to ensure maximum functional contrast.

- **Background:** Pure `#FFFFFF` (White). This provides a clinical, high-glare canvas that mimics paper.
- **Primary (Accent):** Fluorescent Lime (`#CCFF00`). This is used exclusively for "active" states, key call-to-actions, and critical data points. It must always be paired with black text for legibility.
- **Secondary (Content):** Pure `#000000` (Black). Used for all primary text, heavy borders, and structural icons.
- **Tertiary (Muted):** Medium Gray (`#666666`). Used for metadata, secondary labels, and disabled states.

Avoid gradients or soft transitions. Color application is binary: an element is either active (Lime) or inactive (White/Black).

## Typography

This design system uses **JetBrains Mono** across all levels. The typeface’s technical DNA reinforces the "manual" aesthetic. 

- **Headlines:** Use heavy weights (700-800) with tight letter spacing. For maximum impact, headlines should be treated as block elements.
- **Body:** Standard reading weight is 400. Ensure line height is generous (1.6) to maintain readability on high-density screens.
- **Labels:** Always uppercase when used for UI navigation or categories. 
- **Alignment:** Prefer left-aligned text to mimic technical specifications. Avoid center alignment for multi-line text.

## Layout & Spacing

The layout follows a **Fixed-Grid System** inspired by blueprint schematics. 

- **Grid:** Use a 12-column grid for desktop with 20px gutters. Elements should "snap" to the grid with hard 2px black borders.
- **Density:** High density is preferred. Use tight spacing (8px or 16px) between related data points.
- **Containers:** Every logical section of the UI must be enclosed in a border-box. Do not use whitespace alone to separate content; use a 2px horizontal or vertical rule.
- **Mobile:** Transition to a single-column layout. Reduce margins to 16px. Ensure the 2px border remains consistent regardless of screen size.

## Elevation & Depth

This design system rejects shadows and blurs. Depth is communicated through **Structural Layering** and **Line Weight**:

- **Flat Stack:** Elements do not "float." Instead, they are "bolted" to the surface.
- **Active State Elevation:** When an item is selected or active, it is filled with the Primary Lime (`#CCFF00`) color.
- **Overlays:** Modals and menus do not use shadows. They use a thick 4px black border and a solid white background to physically "cut through" the content below.
- **Tonal Tiers:** Use a light gray (`#F2F2F2`) background for "sunken" areas like code blocks or input wells, creating a subtle contrast against the pure white page.

## Shapes

The shape language is strictly **Sharp (0px)**. 

- **Corners:** Every corner in the UI—buttons, cards, inputs, and tags—must be a hard 90-degree angle.
- **Borders:** A consistent 2px black stroke is the primary identifier for all interactive and container elements.
- **Icons:** Use geometric, stroke-based icons. Icon weights should match the 2px rule of the UI borders.

## Components

- **Buttons:** Solid 2px black border, white background. On hover/active, fill with Primary Lime (`#CCFF00`). Text is always uppercase JetBrains Mono.
- **Inputs:** Square boxes with a 2px black border. Focused state replaces the black border with a 4px Primary Lime border or a solid Lime "focus tab."
- **Chips/Tags:** Small rectangular boxes with a 1px black border. Active tags are filled with Lime.
- **Cards:** Defined by a 2px black border. Headers of cards should be separated by a 2px horizontal line.
- **Progress Bars:** Blocky segments. Filled segments are Lime, empty segments are white with a black outline.
- **Data Tables:** High-density rows separated by 1px black rules. Use Primary Lime for the header background or to highlight specific "Live" data cells.
- **Status Indicators:** Use a solid square (not a circle) in Primary Lime for "Success/Active" and black for "Inactive."