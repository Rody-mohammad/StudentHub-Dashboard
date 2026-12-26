# StudentHub Dashboard — Architecture

## Design

- **Design Movement**: Calm modern Arabic SaaS dashboard, StudentHub deep blue + amber, generous whitespace, soft shadows. Reference: Linear/Notion clarity adapted for RTL Arabic.
- **Core Principles**: clarity over decoration; status always visible (published/draft); one primary action per view; Arabic-first RTL with Latin numerals.
- **Color Philosophy**: Primary blue `#1E3A8A` for header/sidebar (trust/brand), amber `#F59E0B` for highlights, active states and warning indicators, dark text `#1F2937` on light background `#F9FAFB`; rose for destructive, emerald for published.
- **Layout Paradigm**: Right sidebar navigation (RTL start), sticky top bar with search + university filter + admin login state, Quick Add bar and content cards in responsive grid; tables collapse to cards on mobile.
- **Signature Elements**: Rounded-2xl cards, pill status badges, amber gradient brand mark with graduation-cap glyph, amber active nav state.
- **Interaction Philosophy**: Instant feedback, optimistic-feeling toasts, confirm dialogs for deletes, skeleton-free simple loading states.
- **Animation**: Subtle fade/slide on view change (180ms), hover lifts on cards.
- **Typography System**: `Tajawal` for Arabic UI, `Inter` for English/numbers (tabular nums for counts/prices).
- **Brand Essence**: "StudentHub Dashboard — كل محتوى الطلاب في مكان واحد" — calm, trustworthy, practical.
- **Brand Voice**: Direct Arabic microcopy. Examples: «أضف عرضاً جديداً»، «حفظ التغييرات».
- **Wordmark & Logo**: Amber rounded square with blue cap glyph + "StudentHub" Latin wordmark and Arabic subtitle.
- **Signature Brand Color**: Blue `#1E3A8A` with amber `#F59E0B` accents.
- **Dark/Light**: Full RTL preserved in both modes; theme toggle in top bar persisted as `studenthub_theme`; CSS variables swap surface/text/border colors.

## Features (incremental update)

- **Top-bar search** (`Search content and listings...` / «ابحث في المحتوى والقوائم…»): filters the current section list by matching text across title, localized fields, category/city/area, university ids and id; on Overview it dims non-matching cards.
- **University filter dropdown**: All + live rows from `universities` (University of Zakho, Zakho Technical Institute, University of Duhok, Duhok Polytechnic University, Other). Filters overview counts, sidebar counts, section lists, Pending Review and last-updated labels. Housing matches via `university_ids` array (`contains`); other content via `university_id`; Universities section via `id`.
- **Quick Add bar** on Overview: `+ Add Housing` / `+ Add Event` / `+ Add Offer` reuse the existing `openEditor(section, null)` creation flows — no duplicated logic. Disabled with a hint in view-only mode.
- **Last updated labels**: each overview card shows `Last updated X days ago` from `max(updated_at)` of that table (filtered by university when set), rendered in amber/warning when older than 14 days, otherwise muted gray. Empty tables show «لا توجد تحديثات بعد».
- **Pending Review card**: combined count of unpublished drafts (`is_published = false`) across housing, transport, deals, events, benefits, books, digital_offers, software_items. Caption: «لا عناصر معلّقة» when 0, otherwise «X عناصر بانتظار المراجعة». Clicking opens `#/pending-review` listing drafts grouped by type with edit shortcuts. Note: anon RLS only exposes published rows, so the count is exact for signed-in admins/editors (0 for anonymous visitors).
- **Users & Roles** (`#/users`): reuses Supabase Auth + `profiles` (role admin/editor/viewer, RLS: admins read/write all rows, users read own). Admins can change roles and activate/deactivate members inline; editors/viewers see a read-only roster; anonymous visitors see a sign-in prompt. New team members still need a Supabase Auth user + a `profiles` row (created in Supabase) before they appear here.

## Technical Architecture

Static single-page app (no build step): `index.html` + `app.js` + `styles.css` served by `node server.mjs` on port 3000. Data layer loads Supabase JS as a browser script and uses the project's publishable key; reads respect RLS (published+active for anon), writes require an authenticated admin/editor profile row. Vercel serves the project root as static output (`/` maps to `index.html`) per `vercel.json`. Routing is hash-based (`#/deals` etc.) with clean-path sync; `public/manus-routes.json` lists the routes for Preview (including `/users` and `/pending-review`).

Internationalization: a small built-in `STR` dictionary in `app.js` keyed by the existing Arabic source strings, with `t()` / `tTpl()` helpers and a `lang` state (`ar` default, `en` optional, persisted in `localStorage` as `studenthub_lang`). Switching sets `<html lang/dir>`, re-renders nav/page/auth/section, and uses `Intl.NumberFormat` with the active locale. Section titles/subs, field labels/hints/placeholders, and select option labels are resolved through the dictionary at render time; DB values (e.g. university names, localized JSON content) are shown as stored.
