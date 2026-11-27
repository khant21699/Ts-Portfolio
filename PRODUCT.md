# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** recruiters and hiring managers screening Khant for senior fullstack roles, often arriving from a LinkedIn link.
- **Secondary:** prospective freelance clients deciding whether to hire Khant for a project.

When the two conflict, the hiring audience comes first.

## Product Purpose

Khant's personal portfolio. It shows who Khant is, what they have built and how to reach them. Success means a visitor judges Khant a credible senior fullstack developer and gets in touch, with job opportunities weighted above freelance enquiries.

## Positioning

Three claims together, none to be dropped in favour of another:

- **AI product experience:** AI teaching assistant, AI companion platforms, and an AI support desk with grounded, cited drafts and human approval.
- **Frontend craft backed by backend work:** strong interface and motion work, with APIs and databases behind it.
- **End-to-end ownership:** products taken from database to deployment.

## Operating Context

- A single page with four sections: intro, Works, About and Contact.
- Live at https://khant-dev.netlify.app/.
- Shared as a link, including on LinkedIn, so the social preview card (`public/og-image.png`, source `docs/og-card.html`) and the metadata in `index.html` are part of the product.
- Works opens with Support Desk as the featured project (labelled personal), then Professional Work, other Personal Projects (with a details overlay) and a collapsible Archive.

## Capabilities and Constraints

- Most recent role: Senior Fullstack Developer at Concepts Unlimited Project Management Services, ended September 2026. Based in Bangkok, Thailand. From Myanmar.
- Professional Work covers for pleasuredome.ai and pleasuredomes.ai are NSFW products: they stay blurred until the visitor chooses to view them.
- React, TypeScript, Vite and Tailwind. Static site with no backend.
- Roles on Professional Work: Fullstack Engineer on pleasuredome.ai and pleasuredomes.ai, Frontend Engineer on Rabbit Reader. Personal projects: Fullstack.

## Brand Commitments

- Name shown as "Khant".
- The backdrop is a 3D "exploded stack" (interface, API, database, AI model) that reacts to scroll, with a loading screen. It replaced the WebGL tunnel.
- The infinite scroll loop must be kept.
- Light and dark themes with a header toggle, defaulting to the visitor's system setting; ink, off-white and signal orange; Bricolage Grotesque and Instrument Sans.
- The stack highlights the layers each project actually uses, with a caption naming the project.

## Evidence on Hand

- Professional work: pleasuredome.ai, pleasuredomes.ai and Rabbit Reader (by Urvin.AI), with cover images in `src/assets/`.
- Personal projects: Support Desk and a Zara-inspired storefront (non-commercial, not affiliated with any brand). Data in `src/data/personalProjects.ts`, screenshots in `src/assets/support-desk/` and `src/assets/zara/`.
  - Source: https://github.com/khant21699/ai-support-deck and https://github.com/khant21699/zara-inspired-ecommerce
  - Storefront demo: https://zara-inspired-ecommerce.vercel.app (Support Desk has no live demo).
- Archive: earlier React, Next.js and React Native projects.
- Experience and education: `src/sections/About.tsx`.
- Contact and profile links: `src/sections/Hero.tsx` and `src/sections/Contact.tsx`.
- None on hand: testimonials, client quotes, usage metrics or results figures. Do not invent them. Numbers visible in project screenshots are demo data.

## Product Principles

1. Serve the hiring screen first: role, strongest work and contact must be easy to find.
2. Show the work. Support claims with real projects, screenshots, source and demos.
3. Say only what is true of Khant's own contribution, and distinguish professional work from personal projects.
4. Present AI, interface craft and end-to-end delivery as one capability.
5. The stack and the loop are part of the identity; they must not get in the way of reading the work.
