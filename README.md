# Waseema Shaik — Frontend Developer Portfolio

A responsive, editorial-style personal portfolio built with Next.js App Router, React and TypeScript.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Portfolio content

- Experience timeline: Tata Consultancy Services, December 2021 to December 1, 2026.
- Roles: Frontend Developer (Dec 2021–Dec 2023) and Senior Frontend Developer (Dec 2023–Dec 1, 2026), based on the dates and role progression confirmed by Waseema.
- Two anonymised enterprise case studies: US pension platform (Jan 2025–Dec 1, 2026) and UK pension website (Dec 2021–Dec 2024).
- Case studies include context, challenge, contribution, outcomes, technology tags and conceptual frontend integration diagrams.
- The architecture diagrams are intentionally labelled conceptual. They summarise the resume's stated React, GraphQL/REST and API validation responsibilities; they are not claims about confidential client infrastructure or a verified system architecture.
- Skills, education (B.Tech, 7.88 CGPA), awards, email and LinkedIn are included from the supplied resume and confirmed portfolio details.
- No GitHub link or profile photo is displayed, per preference. No certifications or client/product brand names are displayed.

## Personalise before deployment

- Add the final production domain to `src/app/sitemap.ts` and configure `metadataBase` / canonical metadata in `src/app/layout.tsx` once the domain is known.
- Add a custom Open Graph image if desired.
- Review all case-study statements and metrics before publishing, especially any information covered by employer/client confidentiality.
- The resume PDF supplied by Waseema is in `public/Waseema-Shaik-Resume.pdf` and linked from the navigation. **The supplied PDF still says `Dec 2021 – Present`; update the PDF before public deployment so it matches the confirmed December 1, 2026 last working day.** The website's experience timeline uses the confirmed end date.
- Contact currently uses `mailto:` and a copy-email action. It does not submit to a server or store messages.
- No phone number, GitHub profile, certifications, photo or external project/demo links are displayed.

## Deployment

Import this repository into Vercel and deploy using the default Next.js settings. Configure your final domain, then update sitemap and canonical metadata.

## Accessibility and performance

Includes semantic landmarks, keyboard-operable navigation and filter controls, visible labels, responsive layouts and a `prefers-reduced-motion` override. Run a production build, Lighthouse, keyboard and screen-reader review before release; performance scores are not guaranteed by source generation alone.
