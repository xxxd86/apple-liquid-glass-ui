---
name: apple-liquid-glass-ui
description: Generate Apple VisionOS-style liquid glass UI components with layered glass material, spring motion, dynamic light environments, and light/dark theming. Use when asked to build or style premium Apple-like glassmorphism interfaces or to produce single-file vanilla HTML/CSS/JS UI demos without external dependencies.
---

# Apple Liquid Glass UI

## Overview

Generate Apple-grade liquid glass interfaces in a single HTML file using vanilla HTML, CSS, and JavaScript with realistic glass material, spring physics motion, animated light environments, and theme toggles.

## Workflow

1. Collect the target components, layout, and content hierarchy.
2. Scaffold a single HTML file with inline `<style>` and `<script>` blocks and a system font stack.
3. Add the light environment behind all glass surfaces: three large gradient blobs, heavy blur, slow floating animation.
4. Define a reusable glass surface class with layered rendering (refraction, specular, edge lighting, caustic, interactive glare).
5. Implement motion and interaction physics: spring easing, press scale, hover lift, and sliding active indicators.
6. Add a theme system with `:root` and `[data-theme="dark"]` overrides plus an animated theme toggle.
7. Verify offline operation and remove all external dependencies.

## Output Constraints

- Produce a single HTML file only.
- Use vanilla HTML, CSS, and JavaScript only.
- Inline all SVG icons.
- Run fully offline with no external CDN requests.
- Avoid React, Vue, Tailwind, and external frameworks.

## Core Systems

### Material System

- Use `backdrop-filter: blur(...) saturate(...)` for refraction.
- Layer pseudo-elements for specular highlights, edge lighting, caustic reflections, and interactive glare.
- Use the CSS variables in `references/design-tokens.css` for consistency.

### Motion System

- Use spring easing `cubic-bezier(0.34,1.2,0.64,1)` for primary transitions.
- Use timing tokens `120ms`, `300ms`, and `520ms` for fast/normal/spring motion.
- Prefer `transform` and `opacity` animations to avoid layout thrash.

### Light Environment

- Place three oversized gradient blobs behind the UI.
- Apply heavy blur and slow floating animation to create refracted color.
- Ensure glass surfaces sit above the light environment layer.

### Interaction Physics

- Apply press feedback `transform: scale(0.92)` on active states.
- Implement cursor-reactive glare by updating CSS variables on pointer move.
- Use a sliding active indicator for navigation selections.

### Theme System

- Implement `:root` and `[data-theme="dark"]` variables.
- Animate theme icon transitions for a premium feel.

## References

- Load `references/design-tokens.css` for the canonical glass tokens.
- Load `references/demo-navbar.html` for a minimal component example.
- Load `references/architecture.md` for the rendering pipeline and design principles.
