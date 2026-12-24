# Project memory

## Product intent & audience

- Single-page sales-focused portfolio (Vite + React + JSX) for Aldiko Banjar Nahor, targeting Sales, Management Trainee, Business Development, and Commercial roles; recruiters/hiring managers are the audience.
- Section set and navigation: exactly six items — Overview, Profile, Professional Experience, Achievements, Education & Projects, Contact. Root route `/` displays the portfolio directly; no procurement portfolio routes, gateway pages, or links to the separate procurement portfolio project.
- Site is bilingual (EN | ID) via sticky-nav switcher with persistence; English default. Company and tool names remain untranslated.

## Brand personality & voice

- Professional, factual, metrics-forward; no hype. Positioning is Sales-first: procurement and entrepreneurial experience strengthen the commercial profile but never overtake the sales narrative.
- Metric accuracy is a hard constraint; each metric names its company and achievement type. Verified set: Top 3 monthly sales (Kunkwan); USD 25,000+/mo 3PL savings, <10 Days on Hand, 100% on-time material delivery, 98% OTD / 0% aging PO, USD 30,000+ raw material delivery cost reduction, 23%+ per negotiation (Collins Aerospace); USD 3,641,942 project value shown precisely (not 3.64M); IDR 500M+ sourcing savings (Rexline — procurement cost savings, never sales revenue, with an explicit one-line disclaimer); 12% avg cost reduction across 144 consumable items.
- No invented revenue, customer acquisition, sales conversions, or unverified commercial achievements — especially for Hombar.

## Visual design & UX direction

- Dark navy background, white text, subtle red accents; professional typography, clean spacing, consistent cards; sticky nav with scroll-spy across six anchors; brand line "Aldiko Banjar Nahor | Sales & BD Portfolio".
- Avoid: extra nav items, overcrowded headers, competing visual elements, excessive badges, repeated info, dashboard-like density.
- Experience section: one cohesive unified section, exact CV order Kunkwan → Jalur Lintas Logistik → Collins Aerospace → Rexline → Hombar, with three subtle group labels (Direct Sales / Procurement & Commercial / Entrepreneurial & Business Development) — contextual only, not navigation. Collins Aerospace shows Direct Material Buyer and Project Buyer as sub-roles under one company card.
- Icons via lucide-react; no extra UI/theme/icon packages.

## Decisions, constraints & rationale

- Static site, no backend; all content in a data file (`sales.ts`); `@/` path alias to `src/`; components reused, no duplicate experience sections.
- Content refinement over redesign: existing portfolio descriptions, visuals, interactions, and company-specific logic preserved rather than replaced by shorter CV bullets; CV is reference for names, titles, dates, and verified facts only.
- Metrics never transferred between companies; discrepancies between CV and portfolio flagged, not silently fixed. Precise figures preferred over rounded ones.
- Hombar presented as entrepreneurial BD initiative (platform contributions + BD activities), not a tech portfolio; its company-specific content preserved with no fabricated commercial results.
- Full-site i18n with persistence, including any new labels; validation routine after changes: TypeScript check, production build, lint, anchor/nav verification, company sequence verification, responsive checks.

## Open questions & assumptions

- Awaiting user values for: Project 01 period; Project 02 role and period — keep bracketed placeholders visible until confirmed.
- Assume Kunkwan/Jalur Lintas sales content and remaining experience details stay as currently implemented unless the user provides updates.