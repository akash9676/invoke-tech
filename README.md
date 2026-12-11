# Invoke Tech

Invoke Tech builds chatbots, sports AI tools, and managed IT for organizations in every sport, with a focus on tennis, pickleball, and other racket sports.

[Live website](https://akash9676.github.io/invoke-tech/) · [Design guide](docs/design-system.md)

## Pages

- **Home** (`#/`) features the sports gallery and service overview.
- **Services** (`#/services`) covers chatbots, sports AI, and managed IT, with six interactive AI examples.
- **Who we serve** (`#/who-we-serve`) covers clubs and academies, agencies, and leagues and federations.
- **About** (`#/about`) explains the team's approach, delivery process, and FAQs.
- **Contact** (`#/contact`) creates a downloadable project brief in the browser. The static site has no submission endpoint and sends no personal details.

## Development

The site uses React 19, TypeScript, Vite 6, Tailwind CSS 4, and Motion. Use Node 22 and pnpm 12 to match the deployment workflow.

```powershell
pnpm install --frozen-lockfile
pnpm dev
pnpm run build
pnpm preview
```

Every push to `main` triggers the [GitHub Pages workflow](.github/workflows/deploy.yml) to build and deploy `dist/`. Hash routes and relative asset paths keep the site usable at the repository subpath.
