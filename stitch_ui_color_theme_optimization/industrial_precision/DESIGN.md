---
name: Industrial Precision
colors:
  surface: '#f8f9fa'
  surface-dim: '#d9dadb'
  surface-bright: '#f8f9fa'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f5'
  surface-container: '#edeeef'
  surface-container-high: '#e7e8e9'
  surface-container-highest: '#e1e3e4'
  on-surface: '#191c1d'
  on-surface-variant: '#584236'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f2'
  outline: '#8b7264'
  outline-variant: '#dfc0b0'
  surface-tint: '#994700'
  primary: '#994700'
  on-primary: '#ffffff'
  primary-container: '#f27405'
  on-primary-container: '#522300'
  inverse-primary: '#ffb68b'
  secondary: '#5d5e61'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e5'
  on-secondary-container: '#636467'
  tertiary: '#585f6c'
  on-tertiary: '#ffffff'
  tertiary-container: '#9198a7'
  on-tertiary-container: '#29303d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbc8'
  primary-fixed-dim: '#ffb68b'
  on-primary-fixed: '#321200'
  on-primary-fixed-variant: '#753400'
  secondary-fixed: '#e2e2e5'
  secondary-fixed-dim: '#c6c6c9'
  on-secondary-fixed: '#1a1c1e'
  on-secondary-fixed-variant: '#454749'
  tertiary-fixed: '#dce2f3'
  tertiary-fixed-dim: '#c0c7d6'
  on-tertiary-fixed: '#151c27'
  on-tertiary-fixed-variant: '#404754'
  background: '#f8f9fa'
  on-background: '#191c1d'
  surface-variant: '#e1e3e4'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-sm:
    fontFamily: Hanken Grotesk
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.05em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 8px
  sidebar-width: 260px
  container-max: 1440px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
---

## Brand & Style

This design system is built for high-utility enterprise environments where clarity, speed of data digestion, and operational reliability are paramount. It evolves the existing "light-wash" aesthetic into a **Modern Corporate** style that leverages tonal layering and "Deep Charcoal" foundations to solve the issue of visual flatness.

The brand personality is authoritative yet approachable, utilizing a "Constructive Orange" to signal action and focus. By moving away from a purely white-and-light-orange palette, the system introduces a "Submarine" depth—using dark sidebar surfaces and distinct content wells to anchor the user’s eye. This creates a clear mental model: the sidebar is the engine room (control), and the main canvas is the operational floor (action).

## Colors

The palette is anchored by **Deep Charcoal (#1A1C1E)**, which is used for the sidebar and primary headings to provide the "depth" missing in the original design. **International Orange (#F27405)** is reserved for high-intent actions, critical status indicators, and active navigational states.

To solve the "light colors everywhere" feedback:
- **Surface Foundations:** We use a tiered neutral scale. Backgrounds occupy a soft gray (#F8F9FA), while cards and workspace containers use pure white (#FFFFFF) to pop forward.
- **Semantic Accents:** Orange is used sparingly as a "stroke" or "indicator" rather than a background wash, preventing visual fatigue.
- **Functional Grays:** A systematic range of grays manages the hierarchy of secondary information (labels, timestamps, and breadcrumbs).

## Typography

The system utilizes **Hanken Grotesk** for headlines to provide a sharp, modern, and engineered feel. Its geometric clarity stands out against data-heavy views. For body text and functional UI elements, **Inter** is used for its exceptional legibility and neutral tone.

Hierarchy is enforced through a strict contrast between `Label-MD` (all-caps for metadata/categories) and `Headline` levels. The "Workspace" indicator and "Card Titles" utilize the high-contrast Hanken weights to ensure the user always knows their location within the ERP architecture.

## Layout & Spacing

The layout adopts a **Fixed Sidebar / Fluid Canvas** model. 

1.  **The Sidebar:** A fixed 260px column using a dark theme. This separates the global navigation from the local workspace.
2.  **The Canvas:** A fluid area with a maximum content width of 1440px to prevent line lengths from becoming unreadable on ultra-wide monitors.
3.  **Rhythm:** A strict 8px grid governs all padding and margins. Cards use 24px internal padding to provide "breathability" around high-density data points.
4.  **Responsive Behavior:** On tablet, the sidebar collapses into an icon-only rail or a hamburger menu. On mobile, the multi-column card layout reflows into a single-column stack with 16px horizontal margins.

## Elevation & Depth

To eliminate the "flat" feeling, this system uses **Tonal Elevation** instead of heavy shadows:

- **Level 0 (Floor):** The sidebar (#1A1C1E) and the main background (#F8F9FA).
- **Level 1 (Surface):** White cards (#FFFFFF) with a very subtle, 1px neutral-200 border. No shadow is used here to keep the "clean" look.
- **Level 2 (Active/Focus):** Elements being interacted with receive a "Soft Ambient" shadow (0px 4px 12px rgba(0,0,0,0.05)) to lift them slightly.
- **The "Anchor" Effect:** High-level metrics use a 4px left-hand border in "Constructive Orange" to create a vertical visual anchor, guiding the eye downward through the data.

## Shapes

The system uses a **Soft (0.25rem / 4px)** corner radius as the primary standard. This maintains the professional, "engineered" feel of an ERP while removing the harshness of sharp 90-degree corners.

- **Standard Buttons & Inputs:** 4px radius.
- **Data Cards:** 8px (rounded-lg) to provide a clear container container boundary.
- **Status Chips:** 100px (Pill-shaped) to distinguish them from interactive buttons or data fields.

## Components

### Buttons
- **Primary:** Solid "Constructive Orange" with white text. No gradient. 
- **Secondary:** Transparent background with a "Deep Charcoal" 1px border.
- **Ghost:** No border or background; text-only using Primary Orange for actions.

### Sidebar Items
- **Inactive:** Medium gray text on the dark charcoal background.
- **Active:** White text with a solid orange vertical bar (4px) on the left edge. The background of the active item should be a slightly lighter charcoal (#2C2E30) to create depth.

### Cards & Work Queue
- **Metric Cards:** Large Hanken Grotesk values. The "Comparison" text (e.g., "12% above plan") should use semantic coloring (Green for success, Red for warning) rather than the brand orange to avoid confusion.
- **Work Queue Rows:** Use thin horizontal dividers (#E5E7EB). On hover, the entire row should take a subtle light-gray highlight (#F3F4F6).

### Input Fields
- Use a white background with a 1px gray border. On focus, the border transitions to Primary Orange with a 2px outer "glow" of 10% opacity orange.