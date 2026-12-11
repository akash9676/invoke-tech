# Invoke Tech design guide

The site leads with tennis and pickleball while showing that its services cover every sport. Use concrete examples such as court bookings, rally analysis, and event registration.

## Color and type

[Shared styles](../src/styles/tokens.css) define the Tailwind theme and component styles. [Homepage styles](../src/styles/home.css) cover the gallery, ticker, and service cards.

| Role | Value | Usage |
| --- | --- | --- |
| Canvas | `#080808` | Header, hero, and dark sections |
| Light background | `#f4f5f1` | Service and FAQ sections |
| Lime | `#c1fa38` | Actions, active controls, and highlights on black |
| Dark green | `#476407` | Emphasis and focus on light backgrounds |
| Anton | Display | Uppercase page and section headings |
| Inter | Body | Navigation, forms, cards, and descriptions |
| System monospace | Details | Gallery counter and sample measurements |

Use `.light-editorial-band` for sections with dark text on a light background. Inside either theme, `text-ink`, `text-ink-muted`, `text-accent-text`, `.btn-primary`, and `.btn-outline` adjust automatically. The fonts ship locally through Fontsource.

Use [BrandLogo](../src/components/BrandLogo.tsx) for the inline logo. Keep the matching SVG files in [public](../public) in sync with its geometry and colors.

## Images and layout

The [sports gallery](../src/components/HeroSection.tsx) pairs each WebP with an illustrative measurement. The values are examples. Position the marker as a percentage of the image width and height. Keep the athlete on the right so that the heading has space on the left. On phones the photograph sits above the copy and the measurement is hidden.

Use `--container-max` and `--gutter` to align the navigation and page sections. Verify that each page fits at 320px and that the sticky header clears scroll targets.

## Interaction

- The gallery advances only when the visitor presses an arrow. The ticker has a pause control and becomes a scrollable strip with reduced motion.
- Use the existing Motion configuration and `m` components for route and tab transitions. Respect reduced motion for CSS effects and smooth scrolling.
- Preserve focus indicators, arrow key navigation in tabs, and the mobile dialog's focus return. Keep both the AI previews and project brief usable with a keyboard.
