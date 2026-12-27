# Arjun's portfolio

My portfolio covers ERP development, workflow automation and business apps.
The website lives in **dark-minimal/**. Astro builds the pages, React handles
interactive components, and Tailwind CSS provides most of the styling.

## Run it locally

Use Node.js 24 and pnpm 11.2.2. Open a terminal in the repository folder.

```sh
cd dark-minimal
pnpm install
pnpm dev
```

Open the URL printed in the terminal, usually
[localhost:4321/dark-minimal/](http://localhost:4321/dark-minimal/).
If that port is busy, use the port Astro prints. Save a file to see the
page refresh. Press Ctrl+C to stop the server.

## Where to start reading

All paths below are inside `dark-minimal/`.

| To understand or change | Open |
| --- | --- |
| Page order, About Me, experience and education | [index.astro](dark-minimal/src/pages/index.astro) |
| Homepage text and typing animation | [home.astro](dark-minimal/src/components/home.astro) |
| Navigation and scroll behaviour | [nav.astro](dark-minimal/src/components/nav.astro) |
| Service buttons and hover state | [SkillsList.tsx](dark-minimal/src/React/SkillsList.tsx) |
| Project data and the four-second timer | [projectIndex.astro](dark-minimal/src/components/projectIndex.astro) |
| How one project expands | [projectRow.astro](dark-minimal/src/components/projectRow.astro) |
| Contact form and social links | [contact.astro](dark-minimal/src/components/contact.astro) |
| Footer counter and heart animation | [LikeButton.tsx](dark-minimal/src/React/LikeButton.tsx) |
| Moon, photo animation and music | [love.astro](dark-minimal/src/pages/love.astro) |
| Fonts, theme colours and page metadata | [Layout.astro](dark-minimal/src/layouts/Layout.astro) |

## Three small exercises

1. Edit one sentence in About Me and save. This shows how Astro turns a
   component into HTML.
2. Follow a project from the `featured` array through `.map()` to
   `ProjectRow`. Change a bullet and see which row updates.
3. In `SkillsList.tsx`, follow `setActive` from the pointer event to the
   detail panel. This shows how React state changes what you see.

## Check the build

From `dark-minimal/`, run `pnpm build` to check types and generate the
static website in `dist/`. Run `pnpm preview` to test that build locally.

## Before hosting

- Check the site URL and base path in `astro.config.mjs` and the metadata
  in `src/layouts/Layout.astro`. The current base path is `/dark-minimal/`.
- Replace the homepage's example links and set a real Formspree endpoint
  in `contact.astro` before relying on the form.
- Likes work locally by default. For shared likes, copy `.env.example` to
  `.env` and configure Firebase and the Firestore `likes/counter` document.
  Keep local environment files out of Git.
- Files in `public/` are served directly, including the Love page photos and GIF.

Based on the Dark Minimal template. See the [template license](dark-minimal/LICENSE).
