# Invoke Tech design guide

The site leads with tennis and pickleball while showing that its services cover every sport. Use concrete examples such as court bookings, rally analysis, and event registration.

## Color and type

[Shared styles](../src/styles/tokens.css) define the Tailwind theme and component styles. [Layout styles](../src/styles/home.css) cover the gallery, page introductions, and service columns.

| Role | Value | Usage |
| --- | --- | --- |
| Forest | `#102c24` | Service and organization sections |
| Ivory | `#faf9f5` | Navigation and page introductions |
| Pale green | `#d4eaa7` | Actions and highlights on dark backgrounds |
| Dark green | `#226349` | Emphasis and focus on light backgrounds |
| Inter | Display and body | Headings, navigation, forms, and descriptions |
| Instrument Serif | Italic | Homepage headline accent |

Use `.light-editorial-band` for sections with dark text on a light background. Inside either theme, `text-ink`, `text-ink-muted`, `text-accent-text`, `.btn-primary`, and `.btn-outline` adjust automatically. The fonts ship locally through Fontsource.

Use [BrandLogo](../src/components/BrandLogo.tsx) for the inline logo. Keep the matching SVG files in [public](../public) in sync with its geometry and colors.

## Photography

The [sports gallery](../src/components/HeroSection.tsx) loads the selected photograph. [PageIntro](../src/components/PageIntro.tsx) places text beside a separate image on wider screens and stacks them on phones. Check both crops when changing images.

The following photographs are hosted locally under the [Unsplash License](https://unsplash.com/license).

| File | Photographer and original image |
| --- | --- |
| `clay-serve.webp` | [Moises Alex](https://unsplash.com/photos/man-playing-tennis-WqI-PbYugn4) |
| `pickleball-court.webp` | [eedgar ivann](https://unsplash.com/photos/man-playing-pickleball-on-a-court-tn98VMfWXEs) |
| `football-pitch.webp` | [Edoardo Busti](https://unsplash.com/photos/man-kicking-soccer-ball-on-field-2QwMsZ1TIdI) |
| `outdoor-basketball.webp` | [Ruslan Ruslan](https://unsplash.com/photos/brown-basketball-on-gray-concrete-floor-AhAMJgq5QPM) |
| `club.webp` | [Ryan Searle](https://unsplash.com/photos/aerial-photo-of-tennis-court-surrounded-with-trees-qjrjJnFypa0) |
| `baseline.webp` | [Renith R](https://unsplash.com/photos/woman-playing-tennis-on-court-from-above-A9VpotrPr1k) |
| `court-lines.webp` | [Laura Tang](https://unsplash.com/photos/pickleball-on-blue-and-green-court-9AwSPN41C8U) |

## Interaction

- The gallery advances only when a visitor uses an arrow button.
- Use the existing Motion configuration for route and tab transitions. Respect reduced motion for CSS effects and smooth scrolling.
- Preserve focus indicators, arrow key navigation in tabs, and the mobile dialog's focus return. Keep both the AI previews and project brief usable with a keyboard.
- Use the shared navigation list in [router.ts](../src/lib/router.ts). Each main navigation item has a dedicated hash route. Test direct links, reloads, and browser history under the GitHub Pages subpath.
