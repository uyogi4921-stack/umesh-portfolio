# Umesh Yogi — Personal Portfolio

A dark, animated personal portfolio for Umesh Yogi — builder and business student.
Built with React 18, TypeScript, Vite, Tailwind CSS v4, Framer Motion and lucide-react.

## Getting Started

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# type-check and build for production (output in dist/)
npm run build

# preview the production build locally
npm run preview

# lint
npm run lint
```

## Project Structure

```text
public/
├── hero-avatar.jpg        # full-bleed hero portrait
├── hero-avatar.mp4        # fallback hero video (used when avatarImage is empty)
└── hero-avatar-poster.svg # dark poster frame for the video fallback
src/
├── components/
│   ├── navbar/            # fixed top navigation with smooth-scroll links
│   ├── hero/              # full-viewport hero with avatar + chrome headline
│   ├── about/             # headline, bio and meta details
│   ├── experience/        # numbered 01/02/03 experience rows
│   ├── services/          # numbered services list
│   ├── projects/          # sticky stacking project cards
│   ├── testimonials/      # CSS-only marquee (hidden while empty)
│   ├── footer/            # 3-column footer + bottom strip
│   └── ui/                # shared pieces (SectionHeading, brand icons)
├── data/
│   └── portfolio.json     # ALL site content lives here
├── hooks/
│   └── usePortfolio.ts    # typed access to portfolio.json
├── types/
│   └── portfolio.ts       # TypeScript types for the content schema
└── index.css              # design tokens, chrome gradient, marquee keyframes
```

## Editing Content

Every piece of profile, experience, project and testimonial content comes from
[`src/data/portfolio.json`](src/data/portfolio.json). Components contain no
hardcoded personal content — edit the JSON and the site updates.

### Profile

- `profile.name`, `shortName`, `tagline`, `role`, `bio` — hero, about and footer text.
- `profile.avatarImage` — full-bleed hero portrait (put the file in `public/`).
  If set to `""`, the hero falls back to `profile.avatarVideo`.
- `profile.social` — GitHub, LinkedIn, Instagram, email, phone, website.
  **Any link left as `""` is hidden everywhere automatically** — no broken buttons.

### Experience

Each entry in `experience[]` renders as a numbered row: company, role, period
(monospace pill), summary and the first **three** highlights.

### Projects

Each entry in `projects[]` renders as a sticky card. Useful fields:

- `highlight: true` — pins the project to the top of the list.
- `link` — the LIVE PROJECT button URL; set `""` to hide the button.
- `image` — card visual; set `""` to use the dark placeholder with the
  project title overlaid.

### Testimonials

`testimonials` is an empty array, so the section is completely hidden. To
enable it, add entries shaped like:

```json
{ "quote": "…", "name": "Person Name", "role": "Their role" }
```

The section renders as an infinite right-to-left marquee that pauses on hover
and degrades to a static scrollable row when `prefers-reduced-motion` is set.

### Services

The services list is currently hardcoded in
`src/components/services/Services.tsx` (with a TODO to move it into the JSON).

## Design Tokens

Colors, fonts and gradients live in `src/index.css` (`@theme` block and
`:root` custom properties): background `#0C0C0C`, chrome text gradient
`#646973 → #BBCCD7`, accent gradient purple → magenta → orange, Kanit font.
