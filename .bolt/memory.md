# Project memory

## Product intent & audience

- Single-page portfolio site (Vite + React + JSX) for Aldiko Banjarnahor, a procurement professional, aimed at recruiters/hiring managers and professional networking.
- Sections in fixed order: Hero → About (six metric cards) → Experience (Collins Aerospace/Safran, Rexline Engineering, Hombar) → Capabilities (2×2 grid) → Tools & Systems (secondary tags) → Projects (5 expandable cards) → Innovation (Hombar, highlighted) → Education & Contact.
- Site is bilingual (EN | ID) via a language switcher in the sticky navigation; English is the default for first-time visitors.

## Brand personality & voice

- Professional, factual, metrics-forward; no hype or embellishment.
- Accuracy is a hard constraint: never invent metrics, dates, roles, testimonials; keep figures verbatim (98% on-time delivery, USD 25K+ monthly savings, 12% cost reduction across 144 items, IDR 500M+ savings).
- Illustrative-data badges, fictional-supplier labels, and bracketed placeholders stay clearly marked in both languages.
- Never imply all 144 items sat in one Blanket PO; don't overstate Hombar AI maturity; no material/brand-change claims in Project 05; no company data/dashboard samples; no tools beyond listed ones (no Odoo).

## Visual design & UX direction

- Dark navy background, white text, red accent; single-page layout with sticky navigation.
- Language switcher (EN | ID) top-right in sticky nav; choice persisted across refreshes; full-site translation including project modals, dashboard labels, Hombar demo, education, contact. Company and tool names remain untranslated.
- Company logos via image slots with graceful text fallback; logos shown small and unmodified. Rexline logo now present and wired into the Rexline experience entry and Projects 04–05; Safran and Hombar logos present (Hombar carries a "Current" tag).
- Projects: expandable cards (overview / challenge / approach / results) with HTML/CSS workflow diagrams (no images); Project 03 has a before/after logistics flow diagram.
- Tools & Systems as small, secondary tags in four categories; Hombar innovation section on dark highlighted background.
- Icons via lucide-react; no extra UI/theme/icon packages.

## Decisions, constraints & rationale

- Static site, no backend (per `.bolt/prompt`); Supabase appears only as a résumé tool tag.
- i18n implemented as full-site translation with persistence, prioritizing professional tool names left as-is.
- All portfolio content lives in a content data file; components separated (logo, workflow diagram, section shell, header); `@/` path alias to `src/`.
- Logo slot-and-fallback approach so layout never breaks when files are missing.
- Rexline logo integration complete and verified via app check; the reported translation-syntax error was from an old pre-fix snapshot — current state is clean.

## Open questions & assumptions

- Awaiting user values for: Project 01 period; Project 02 role and period (bracketed placeholders visible until confirmed).
- Assume placeholder values remain visibly bracketed until the user confirms them.