# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

This repository builds the **Hack Michigan (HackMI)** marketing site. It started from the **Darkness** Astro template; entries below include both upstream template history and HackMI-specific work.

## [Unreleased]

## [1.1.4] - 2026-05-19

### Added

- Typed Sanity fetch layer (`src/lib/sanity/fetchers.ts`): `safeFetch` wrappers, optional strict mode via `PUBLIC_SANITY_STRICT_MODE`, and `getChallengeWinners()` for sponsor challenge winners.
- **`awardingSponsor`** on hackathon projects in Sanity (radio list, one winner per sponsor) with Studio validation preventing duplicate winners (`studio-hack-michigan-/schemaTypes/hackathonProject.ts`).
- Shared sponsor-challenge metadata (`src/lib/sanity/challengeSponsors.ts`, `studio-hack-michigan-/schemaTypes/challengeSponsors.ts`) kept in sync between Studio and the site.
- **`SponsorWinnersSection`** on `/projects/` — highlights DTE, StartMidwest, AI Collective Detroit, and Compass Detroit challenge winners with logos and links to project detail pages (`src/components/SponsorWinnersSection.astro`).
- Static winner fallbacks (`src/data/challengeWinnerFallbacks.ts`) until every winning project is tagged in Sanity.
- Team **`teamDescription`** portable text (up to 1,000 plain-text characters) and wide-logo guidance on team documents; rendered on `/projects/team/[slug]/` (`studio-hack-michigan-/schemaTypes/team.ts`).
- **`hasSanityImage`** image guard and `teamLogo` URL helper in the Astro Sanity client layer.
- **`portableTextPlainLength`** utility in Studio for consistent portable-text length validation (`studio-hack-michigan-/schemaTypes/portableTextUtils.ts`).
- **Media** and **Fuel** sponsor tiers; logos for Why Not Collab (media) and Luminesso Coffee (fuel).
- AI Collective Detroit as a **community** sponsor.
- Navigation **scroll-spy** (IntersectionObserver) so active nav links track the section in view (`src/components/Navigation.astro`, `src/data/nav.ts`).
- `rel="sponsored"` on external sponsor links via `MaybeLink` (`src/components/primitives/MaybeLink.astro`).
- Shared deploy **rate-limit** module (`src/lib/deploy/rate-limit.js`).
- Vitest coverage for challenge sponsors, fetchers, team logos, `MaybeLink`, and sponsor logo data.
- Playwright visual-regression baselines for the projects grid and related UI updates.

### Changed

- Hackathon browsing moved under **`/projects/`**: listing, project detail, team detail, and variants routes now live in `src/pages/projects/` (removed `src/pages/hackathon/index.astro`).
- **Vercel redirects** send `/hackathon/` and legacy `/hackathon/project/*` and `/hackathon/team/*` URLs to their `/projects/` equivalents (`vercel.json`).
- Playwright E2E specs updated for the `/projects/` “Projects” nav target (replacing `/hackathon/`).
- Refactored **project cards** and project/team detail layouts (`src/components/cms/ProjectCard.astro`, `src/pages/projects/project/[slug].astro`, `src/pages/projects/team/[slug].astro`).
- Event **schedule/agenda** aligned with the finalized three-day agenda (`src/data/eventAgenda.ts`).
- Landing-page **section order** matches navigation; dim secondary text uses a shared `--font-size-body` fluid scale (`src/styles/global.css`).
- Sponsor logo data expanded (additional tiers/logos, `rel=sponsored` behavior, tests in `src/data/sponsorLogos.test.ts`).
- Sanity Studio dependency refresh (`studio-hack-michigan-/package.json`).

### Fixed

- Team description validation counts **plain-text characters**, not Portable Text blocks.
- Duplicate `.team-description` wrapper and unsupported `max-width: stretch` on team pages.
- Luminesso logo **light surface** treatment and fuel-tier grid layout.
- Sponsor link UX, register URLs, mobile breakpoints, and Playwright CI routing.

## [1.1.3] - 2026-05-01

### Added

- `/projects/` route for hackathon project browsing (`src/pages/projects/index.astro`).
- Vercel redirect rule to enforce trailing slashes (`vercel.json`).

### Changed

- Navigation “Projects” now routes to `/projects/` (and remains active on both `/projects/` and `/hackathon/` paths) (`src/components/Navigation.astro`).
  - Navigation links now correctly update active state when they are in view & is ordered to match the content sections on the landing page.
- Sponsor tier `layout` prop now uses the shared `SponsorTierKey` union (fixes `"platinum"` typing mismatch) (`src/components/SponsorTier.astro`).
- Deploy page main padding now correctly clears the fixed navigation (`src/pages/deploy.astro`).
- Refined landing copy/layout for About + Challenge sections (`src/components/AboutSection.astro`, `src/components/ChallengeSection.astro`).
- Replaced deprecated default import from `@sanity/image-url` with named `createImageUrlBuilder` in `src/lib/sanity/client.ts`.
- Updated README references to current data layer paths (`src/lib/sanity/`) and removed stale `src/lib/constants.ts` and `/hackathon` references.
- Refreshed local skill notes in `.cursor/skills/hackmi-astro/SKILL.md` to match current repo structure.

### Fixed

- Gold sponsor tier now uses the correct logo tier data and layout (`src/components/SponsorsSection.astro`).

## [1.1.2] - 2026-04-22

### Added

- Optional social profile URLs on **team members** in Sanity (GitHub, LinkedIn, X, Bluesky, Mastodon, Instagram, personal website) and linked labels on hackathon **team** detail pages (`src/pages/hackathon/team/[slug].astro`).
- README: environment variables, standalone Studio usage, content model overview, **For developers** (architecture and workflow), and **Credits**.
- `tsconfig.json` **exclude** for removed `src/pages/about.astro` so the TypeScript program does not expect a deleted route file.

### Changed

- README focused on the HackMI site (Sanity-backed hackathon area, embedded Studio at `/studio`, Vercel deploy) instead of the old portfolio/blog template story.
- `astro.config.mjs`: load `PUBLIC_SANITY_*` with **Vite** `loadEnv` — `loadEnv` is not exported from `astro/config` on Astro 5.
- **Three.js background** (`ThreeBackground.astro`): run initialization on script load as well as `astro:page-load` (avoids a race where the animation never starts); when **prefers-reduced-motion** is set, still **render one frame** so the canvas is not empty.

### Removed

- **Blog and local portfolio projects**: Astro content collections (`src/content.config.ts`), `src/content/blog/`, `src/content/projects/`, blog and projects pages, and related components/layouts.
- **`@astrojs/rss`** dependency (no blog feed).
- Sanity Studio schemas **`post`** and **`project`**; Studio now registers **`team`** and **`hackathonProject`** only. Existing dataset documents of removed types are unchanged until manually deleted or migrated.
- **About** page at `src/pages/about.astro`.

## [1.1.1] - 2026-04-15

### Added

- Prettier formatting config (`prettier.config.mjs`) with a double-quote standard.
- ESLint flat config (`eslint.config.mjs`) for Astro + TypeScript, plus `lint`/`lint:fix` scripts.
- Social card image (`public/social-card.jpg`) in README.md.
- Replaced logos and images with more performant versions.
- Replaced content in various areas of the site with more relevant content.

### Changed

- README Quick Start now points to `cd hackmi26` (was `cd astro-darkness`) and documents `format`/`lint` commands.

## [1.1.0] - 2026-04-11

First tagged release for the **HackMI** fork (marketing site and Vercel-oriented deploy defaults).

### Added

- HackMI landing sections: about, sponsors, event details, logistics, signup, and IBM Agentic campaign CTA.
- `src/lib/constants.ts` for shared external URLs (`EXTERNAL_URLS`) and `EVENT_DETAILS` (name, date, location, mission).
- Configurable site and partner imagery via `src/data/siteLogos.ts` (header brand, org logos, footer sponsors) under `public/images/`.
- Richer site footer: sponsor strip when logos are configured, navigation anchors, and event blurb.

### Changed

- Astro config oriented toward **root-domain** hosting (e.g. Vercel): `base: '/'` and production `site` URL; sitemap/RSS use the same `site` value.
- `package.json` `homepage` aligned with the production domain.

### Removed

- GitHub Actions workflow that deployed static output to **GitHub Pages** (deployment is expected via Vercel or another host).

## [1.0.1] - 2026-03-28

_Released on the upstream [astro-darkness](https://github.com/kpab/astro-darkness) template._

### Fixed

- Three.js animation persistence across View Transitions navigation ([#6](https://github.com/kpab/astro-darkness/pull/6))
- Mobile hamburger menu not working after View Transitions page navigation

## [1.0.0] - 2026-01-04

_Initial [astro-darkness](https://github.com/kpab/astro-darkness) template release._

### Added

- Initial release of Darkness - Astro Dark Theme
- Dark-themed portfolio/blog template with professional color palette
- Three.js particle system with 5000 animated particles and 3D effects
- Full-featured blog system using Astro Content Collections
- Portfolio/project showcase with featured projects support
- Responsive mobile-first design with floating navigation bar
- Smooth animations and hover effects throughout
- TypeScript support for type-safe development
- MDX support for blog posts and project pages
- RSS feed generation for blog posts
- Sitemap generation for SEO
- Content collections for blog posts and projects with schema validation
- Customizable CSS variables for easy theming
- Multiple sample blog posts demonstrating features
- Sample projects showcasing portfolio capabilities
- About page with skills and features sections
- Google Fonts integration (Space Grotesk + DM Sans)
- MIT License

### Technical Stack

- Astro 5.1.0 as the static site generator
- Three.js 0.160.0 for 3D particle effects
- TypeScript 5.9.3 for type safety
- @astrojs/mdx for enhanced markdown support
- @astrojs/rss for feed generation
- @astrojs/sitemap for SEO optimization

[1.1.4]: https://github.com/Compass-Detroit/hackmi26/compare/v1.1.3...v1.1.4
[1.1.3]: https://github.com/Compass-Detroit/hackmi26/compare/v1.1.2...v1.1.3
[1.1.2]: https://github.com/Compass-Detroit/hackmi26/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/Compass-Detroit/hackmi26/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/Compass-Detroit/hackmi26/releases/tag/v1.1.0
[1.0.1]: https://github.com/kpab/astro-darkness/compare/v1.0.0...v1.0.1
[1.0.0]: https://github.com/kpab/astro-darkness/releases/tag/v1.0.0
