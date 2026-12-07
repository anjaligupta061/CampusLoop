# CAMPUSLOOP — PROGRESS & SESSION HANDOFF

> Last updated: 22 November 2026 (end of Day 12 / Create Listing form)
> Companion docs: `CAMPUSLOOP_MASTER_HANDOFF.md` (history Day 1 → mid-Day 8), `PROJECT_CONTEXT.md`, PRD v3.0.
> Labels: **[VERIFIED]** = seen in source export, pasted by Anjali, or confirmed by her in chat. **[UNVERIFIED]** = instructed/reported but not seen. **[OPEN]** = undecided.

---

## 1. Current Status

- **Project:** CampusLoop (MERN campus resource-sharing platform), Anjali's main resume project, built in mentor mode.
- **Phase:** Phase 1 — Frontend with dummy data. Backend not started.
- **Done:** Days 1–8 (foundation, routing, theme, components, landing page + wrap-up), **Day 9 Marketplace**, **Day 10 Dashboard**, **Day 11 Resource Details**, **Day 12 Create Listing form** — all tested by her.
- **Next:** Day 13 — Ticket checkbox + ticket fields + ticket validation (and the start of Lost & Found list if time allows). Starts tomorrow. See Section 10.
- **Overall:** ~12 of the planned 50 days. Backend and most remaining pages still to do.

---

## 2. Codebase Verification History

Earlier, Anjali uploaded `CampusLoop_Full_Source.txt` (code only: no images, no `.git`, no `public/`). Verified then: Theme Context wired, `Counter.jsx` deleted, `Home.jsx` clean, `/login` route exists (no Navbar link), React 19, Vite 8, react-router-dom 7, Tailwind 4 (`@tailwindcss/vite`), lucide-react. Checkpoint commit then: **`c5e3aff`**.

Later pastes: `Navbar.jsx` + `App.jsx` (start of Day 10), `Dashboard.jsx`, `ListingCard.jsx` (pasted mixed with `SaveButton.jsx`; app was running so the real files are assumed fine — [UNVERIFIED]), `CreateListing.jsx` (mid-Day 12, before the last two edits), `Marketplace.jsx` (end of Day 12, before the Create Listing link was added).

Old discrepancy list status:
| Finding | Status |
|---|---|
| Categories grid `lg:grid-cols-6` for 7 categories | Fixed |
| Duplicate `@import "tailwindcss"` in `index.css` | Fixed |
| Unused `use` import in `Login.jsx` | Fixed |
| `listings.js` Lend ₹150 / Rent ₹2500 | Fixed (Lend 0, Rent 50; period not shown on card) |
| `App.css` imported nowhere (dead file) | Not touched |
| Dark-mode gaps: `ListingCard` type badge has no light-mode bg/text colour; mobile menu in `Navbar.jsx`, `NotFound.jsx`, `Profile.jsx`, `Button` secondary; `Marketplace.jsx` h1 is `text-brand-600` only | Not touched |
| Placeholder text "Landing page yahan banega." in LostFound/NeedBoard/Messages | Not touched |
| `index.html` title "client", default favicon | Not touched |
| `docs/` nested duplicate "Continuity Pack" | Not touched |
| `Marketplace.jsx` used `import listings from ...` (default import) while other files use `{ listings }` — means `listings.js` may still have an `export default listings` in addition to the named export | Fix instructed in Day 12 (switch to named import); [UNVERIFIED] whether `listings.js` still has the default export |

---

## 3. Everything Completed

### Day 8 wrap-up
Theme-aware hero (`isDark` from `useContext(ThemeContext)`, `src={isDark ? heroDarkImg : heroImg}`), dark text/gradient on hero, logo in Navbar, cleanups. Tested.

### Day 9 — Marketplace (tested)
`Marketplace.jsx`: grid of all listings; search (controlled input, case-insensitive `.filter` + `.includes` + `.toLowerCase`); empty state; type buttons (All/Sell/Rent/Lend/Giveaway, `selectedType === t` highlight); category `<select>` via `categories.map`; combined filters with `&&` and `(x === 'All' || item.y === x)`. `listings.js` has `category` per item; Lend/Rent prices fixed.

### Day 10 — Dashboard (tested)
`Dashboard.jsx` + `/dashboard` route + Navbar link (one `links` array feeds both menus); `StatCard.jsx`; stat cards "Listings on campus" (`listings.length` = 5) and "Free items" (`.filter(price === 0).length` = 2); "Explore listings" (`slice(0, 3)`); honest empty-state boxes "Upcoming returns" / "Recent activity". Not built (need auth/backend/AI): sidebar, SmartMatch box, "Need Something?" and "My Stats" panels.

### Day 11 — Resource Details (tested)
`ResourceDetails.jsx`, route `/marketplace/:id`, `useParams`, `listings.find((item) => item.id === Number(id))`, not-found early return with back link, details layout with `priceText` logic (Free / Price not set. / ₹N), `ListingCard` title is a `<Link to={`/marketplace/${id}`}>` (only the title, not the whole card; image not clickable).

### Day 12 — Create Listing form (tested step by step; she reported "sab chal raha hai")
1. `src/pages/CreateListing.jsx` created; route `<Route path="/create-listing" element={<CreateListing />} />` in `App.jsx` (above `path="*"`). Route has no `:id` because the listing doesn't exist yet.
2. **Object state:** `const emptyForm = { title: '', type: 'Sell', category: '', price: '', condition: '', location: '' }` defined **outside** the component; `const [form, setForm] = useState(emptyForm)`.
3. **Generic handler:** `handleChange(e)` uses `const { name, value } = e.target`, `setForm({ ...form, [name]: value })`, and clears errors: if `name === 'type'` → `setErrors({ ...errors, type: '', price: '' })`, else `setErrors({ ...errors, [name]: '' })`.
4. **Fields** (all inside `<form onSubmit={handleSubmit}>`, plain Tailwind-styled `<input>`/`<select>` with `name` attributes; the shared `Input` component is NOT used): title (text), type select (Sell/Rent/Lend/Giveaway), category select (`categories.map`, first option `value=""` "Select category"), price (type="number", shown only when type is Sell or Rent; placeholder "Price (₹)" or "Price per day (₹)" for Rent), condition select (Like new/Excellent/Good/Fair, placeholder option), location (text).
5. **Validation in `handleSubmit`:** `e.preventDefault()`, `setSuccess(false)`, `newErrors` object: title `.trim() === ''`; category/condition `=== ''`; location `.trim() === ''`; for Sell/Rent, price `=== ''` or `Number(price) <= 0` → "Enter a price greater than 0". Messages shown under each field (`{errors.x && <p className="mt-1 text-sm text-red-600">…</p>}`). `Object.keys(newErrors).length === 0` means valid.
6. **On valid submit:** builds a clean object `const listing = { ...form, price: form.type === 'Sell' || form.type === 'Rent' ? Number(form.price) : 0 }`, `console.log(listing)`, `setSuccess(true)`, `setForm(emptyForm)`. Success message (green): "Form submitted! (Demo only. Nothing is saved until we build the backend.)". Honest copy: nothing is saved/added to `listings.js`.
7. Debug `<pre>{JSON.stringify(form…)}</pre>` was used during development and then **removed** (instructed; she said everything works) [VERIFIED by her statement].
8. **Marketplace link:** `Marketplace.jsx` got `import { Link } from 'react-router-dom'`, named import `{ listings }`, and the header was wrapped in a flex row with a purple `<Link to="/create-listing">+ Create Listing</Link>` on the right. She did the edit and moved on to the commit; she did not explicitly report the button test [UNVERIFIED].
9. **Git:** she asked for all of Day 12 as one commit. Command given: `git commit -m "Day 12: Create Listing form with validation" -m "<details>"`. Her `git status` showed "working tree clean" and "ahead of 'origin/main' by 1 commit"; she then ran `git push` and said "ho gaya bhai" (final `git status` / hash not pasted). Exact commit message used and hash: [UNVERIFIED].

### Current data files [VERIFIED as pasted earlier]
- `src/data/listings.js`: `export const listings` — 5 items `{ id, title, price, type, category, condition, location, image: null }` (1 DBMS Notes Lend/Books/0; 2 Casio Calculator Sell/Electronics/300; 3 Sony Headphones Rent/Electronics/50; 4 Java Book Sell/Books/250; 5 Study Table Giveaway/Hostel Essentials/0). Possible leftover default export (see Section 2).
- `src/data/categories.js`: `export const categories` — Books, Stationery, Electronics, Hostel Essentials, Clothing, Sports, Other (each `name`, lucide `icon`, full-class `tint`).

---

## 4. Files Created / Modified / Deleted

**Created (Days 10–12):** `client/src/pages/Dashboard.jsx`, `client/src/components/StatCard.jsx`, `client/src/pages/ResourceDetails.jsx`, `client/src/pages/CreateListing.jsx`.
**Modified (Days 10–12):** `client/src/App.jsx` (routes `/dashboard`, `/marketplace/:id`, `/create-listing`), `client/src/components/Navbar.jsx` (`links` array), `client/src/components/ListingCard.jsx` (Link + `id` prop), `client/src/pages/Marketplace.jsx` (Create Listing link, imports), `docs/CAMPUSLOOP_PROGRESS.md` (this file).
**Earlier:** `Home.jsx`, `Navbar.jsx` (logo), `index.css`, `Login.jsx`, `listings.js`, `categories.js` (restored after an accidental overwrite); assets `hero-dark.png`, `logo.png` (not visible in export).
**Deleted:** none.

---

## 5. Concepts Learned

Earlier: `useContext`, destructuring from context, re-render on Provider change, ternary for `src`, mobile-first breakpoints (`md:`, `lg:`), `key`, `slice`, `.filter()` (new array, no mutation), `.includes()`/`.toLowerCase()`, derived state, multiple `useState`, `&&`/`||` short-circuit + parentheses, conditional rendering, empty states, controlled `<select>`, single source of truth, adding a page = component + `<Route>` + `links` entry, reusable `StatCard`, values computed from data, `slice` end-index rule, default vs named exports/imports, dynamic route `:id`, `useParams` (string), `.find()` vs `.filter()`, `Number(id)`, early return for not-found, `priceText` outside JSX, `<Link>` vs `<a>` (no page reload, SPA), template literal in `to`.

Day 12:
- **Object state for forms** (one `useState` object instead of one per field).
- **Spread + computed key:** `{ ...form, [name]: value }`; one generic `handleChange` works for every input/select because each has a `name`.
- **`setState` replaces, doesn't merge** → without `...form`/`...errors` other keys vanish.
- **Input values are always strings** (even `type="number"`) → convert with `Number()` before comparing/saving.
- **Select placeholder option `value=""`** keeps UI and state in sync and makes "nothing chosen" detectable.
- **Conditional fields** (price only for Sell/Rent) via `&&` with brackets around the `||` condition.
- **Validation:** `newErrors` object, `.trim()`, `Object.keys(newErrors).length === 0`; errors in state; message under each field; **frontend validation is UX, backend must repeat it** (security/data integrity).
- **Clearing errors on typing** (`setErrors({ ...errors, [name]: '' })`), special case: changing `type` also clears the `price` error.
- **Form submit:** `<form onSubmit>`, `preventDefault` (without it the page reloads and state is lost).
- **Don't mutate state:** build a new `listing` object from a copy (`...form`) with a converted price.
- **`emptyForm` outside the component** (fixed constant, used for both initial state and reset).
- **Success feedback + reset**, with honest "demo only" copy.
- Reading an error: missing `useState` for `success` caused `success is not defined` — fix by adding the state line.

---

## 6. Interview Question Bank (answers deferred by choice)

**Anjali's decision (21 Nov 2026):** she will answer ALL interview questions together **at the end of the project**, not daily. Don't pressure her; keep adding each day's questions here. At the end, run a mock interview through this bank and give model answers. (Suggestion she heard: write one line per day so recall doesn't fade; her choice.)

Answered in chat so far (graded): shared `listings` array benefit (correct); `.filter()` (correct); `&&` + brackets (correct); blank screen / UX empty state (correct); `e.target.value` (correct); `.toLowerCase()` (correct); `||` short-circuit (correct); `slice(0,2)` count (right); `StatCard` value changes with data (correct); `useParams` id is a string (correct); why no fake entries in empty boxes (right + honesty reason); `<Link>` vs `<a>` — twice (correct: no refresh); route without `:id` (right: no numbering/multiple forms; refined: id identifies an existing resource); `...form` removed (half right: other fields vanish, not just "effect"); category dropdown auto-updates (idea right; reason refined: options generated from the data array); price shown with quotes (reason refined: input values are strings; JSON just shows quotes); `Number()` on price (idea right).

**Pending (unanswered / "nahi pata" — revisit at the end):**
- Day 8: How does the hero image change with theme? `listings.slice(0,4).map(...)`? Why gradient `md:`-only? `lg:` and `key`?
- Day 9: Why isn't `filteredListings` in `useState`? Option `value` must match the data field — why? Does `.filter()` mutate?
- Day 10: default vs named import braces; why `StatCard` is reusable; why "Free items" count isn't state; why one added line in `links` updates both menus.
- Day 11: What is `:id`, what does `useParams()` return? `.find()` vs `.filter()`? Why `Number(id)`? Why the early return? `priceText` outside JSX?
- **Day 12 (new):**
  1. Why one object state for the form instead of a `useState` per field?
  2. Explain `setForm({ ...form, [e.target.name]: e.target.value })` — `...form`, `e.target.name`, `[ ]`.
  3. What happens if `...form` is removed? (also `...errors`)
  4. Input values are strings even with `type="number"` — what must you do before comparing/calculating?
  5. Why does the select have a `value=""` placeholder option?
  6. Why validate on the backend again after validating on the frontend?
  7. Why is `emptyForm` outside the component?
  8. Why build a new `listing` object from `...form` on submit instead of changing `form`?
  9. How does one `handleChange` serve all fields?
  10. Why clear an error as soon as the user types in that field?
- Resume-worthy talking points so far: single source of truth for data, derived data not state, honest UI without fake metrics, dynamic routes, reusable components, controlled forms with generic handler, validation (frontend + planned backend).

---

## 7. Bugs, Errors, Unfinished

**Bugs (all resolved):**
- `categories.js` overwritten with listings code during a paste → `does not provide an export named 'categories'` in `Home.jsx` (Day 9). Fixed by restoring both data files.
- `import { ListingCard }` with braces in `Dashboard.jsx` → cards not showing (Day 10). Default export → import without braces.
- `success is not defined` in `CreateListing.jsx` (Day 12): the `useState` line for `success` was missing. Fixed by adding it.
- Several multi-file pastes in one block (Navbar+App+git output; ListingCard+SaveButton; Day 12 edits placed in wrong order) — ask her to paste one file per code block; for placement confusion give the whole file.

**Unverified:** `console.log(isDark)` removed from `Home.jsx`; logo white-background fix in dark mode (needs transparent PNG); `DashBoard` → `Dashboard` rename; Day 12 button on Marketplace tested; `listings.js` default export leftover; exact Day 12 commit message/hash and final push output.

**Still UI-only (don't treat as complete):** Home `SearchBar`, 4 `ActionCard`s (no onClick), `CategoryCard` (links to `/marketplace`, doesn't preselect category), `SaveButton` (local state), `Login` (no validation/backend, no Navbar link), `FeatureItem`, **Create Listing (validates and logs only; nothing is saved or shown in Marketplace; no image upload; no description field)**. Marketplace filters work on dummy data only; no price/condition/sort; Rent price shows "₹50" without period. Create Listing isn't linked from the Navbar (only from Marketplace). Create Listing doesn't use the shared `Input` component (`Input.jsx` never checked for a `name` prop) — possible refactor later.

**Pending polish:** Aurora background (postponed); hero Gemini sparkle watermark; dark-mode gaps (Section 2); dead `App.css`; placeholder text on LostFound/NeedBoard/Messages; `index.html` title; Dashboard/details/create pages publicly reachable (to be protected after auth).

**Open decisions:** hero card vs edge-to-edge; Layout `py-8` vs `py-4`; **Tickets: which ticket kinds are allowed (college events, movies/concerts, travel) — travel tickets (e.g. name-linked train tickets) undecided; I'm not a lawyer, verify railway rules.**

---

## 8. Exact Stopping Point

- Day 12 finished, committed as one commit and pushed (her statement "ho gaya bhai" after `git push`; she noted she had not made separate Day 12 commits — note: earlier `git status` after Day 11 showed "up to date" and clean, so Days 8–11 were already pushed).
- She asked for this progress file and said Day 13 starts tomorrow.
- No ticket code exists yet: no checkbox, no ticket fields, no ticket listings in `listings.js`, no "Tickets only" filter.

---

## 9. Roadmap Status & Git

**Roadmap (50 days @ ~2 hrs/day) preserved:**
- Phase 1 Frontend with dummy data: **Day 13** ticket checkbox/fields/validation + Lost & Found list, Day 14 Lost & Found report forms/status badges + Need Board UI, Day 15 Profile, loading/empty/error states, toast, polish (Aurora, dark-mode gaps, CategoryCard → preselect category, Rent period label, maybe use shared `Input`).
- Phase 2 Backend & Auth (Days 16–22): Express, MongoDB Atlas/Mongoose/User schema, register (bcrypt), login (JWT), auth + role middleware, frontend Login/Register + Axios + AuthContext, protected routes + Profile API.
- Phase 3 Marketplace backend (23–29); Phase 4 Lost & Found (30–34); Phase 5 Socket.IO chat, notifications, LoopBack, Need Board backend (35–39); Phase 6 SmartMatch, AI Listing Assistant, LoopTrust, LoopImpact (40–44); Phase 7 Admin, security, testing, deployment, README/resume/mock interview (45–50).
- Accounts needed later: MongoDB Atlas (Day 17), Cloudinary (Day 23), AI API key (Day 41), hosting (Day 49). Plan is flexible (may stretch to 55–60 days).

**Changes so far:** Marketplace before Dashboard (her choice); numbering shifted ~1 day (Marketplace=9, Dashboard=10, Resource Details=11, Create Listing=12); Dashboard intentionally simplified. Marketplace follow-ups pending: CategoryCard preselect (`useSearchParams`), sort/price/condition filters, "Tickets only", Rent period label, clickable card image.

**Git:** last **fully verified**: Day 11 push — "up to date with 'origin/main'", clean tree. Day 12: local commit existed ("ahead by 1"), push reported done; final status/hash not pasted. Next session start: ask for `git status` and `git log --oneline -5`. Suggest committing after each step (she tends to commit once per day; one commit per day is acceptable). Never suggest destructive commands (`reset --hard`, `clean -fd`, `--force`).

---

## 10. NEXT TASK — Day 13: Tickets in Create Listing (step by step)

Goal: add the Tickets feature to the existing form (a flag on a normal listing, NOT a new category), with validation, then show it in the UI. Small steps; she types the logic.

**Rules decided earlier:** tickets are a checkbox on a normal listing; selling price must be ≤ original (face value) price — anti-scalping, validated on frontend now and on the **backend later**; listing auto-hides after the event date (backend, Day 28); no in-app payment; report button + LoopTrust later; warning text on tickets; no identity/ownership guarantee.

**Before coding:**
1. `git status` + `git log --oneline -5`; commit/push anything outstanding.
2. Ask her to paste the current `CreateListing.jsx` (one block) and confirm the Marketplace "+ Create Listing" button works.
3. Ask the open decision: which ticket kinds to allow (events/fests, movies/concerts, travel). Suggestion: add a "Ticket kind" select; for travel, allow only bus/flight or via Need Board, plus a disclaimer (name-linked train tickets not freely transferable). Her choice; record it here.

**Steps:**
1. Concept: checkbox state is `checked` (boolean), not `value`. Add `isTicket: false` to `emptyForm`. Add the "This is a ticket" checkbox; update `handleChange` to read `e.target.type === 'checkbox' ? e.target.checked : e.target.value`. Test (checkbox toggles; other fields unaffected; reset works).
2. Show ticket fields only when `form.isTicket`: event/route name, date & time (`type="datetime-local"`), venue (or source→destination for travel), quantity, original price (face value) — add them to `emptyForm`.
3. Validation: required ticket fields; quantity integer ≥ 1; original price > 0; **selling price ≤ original price** (use `Number()` on both; for Sell type); show messages; clear on typing; also clear ticket errors when the checkbox is unticked.
4. Ticket warning text on the form (no in-app payment, meet in a public campus place, verify before paying) — honest copy, no safety guarantee.
5. Clean `listing` object on submit: include ticket fields only if `isTicket`, numbers converted with `Number()`, `console.log` it (still no saving).
6. Dummy data: add 1–2 ticket listings to `listings.js` with ticket fields; show a "Ticket" badge on `ListingCard` and ticket info (event, date, venue, quantity, original price) on `ResourceDetails`; add a "Tickets only" toggle/filter on Marketplace.
7. If time remains: start Lost & Found list page (`LostFound.jsx`, replace placeholder text, dummy `lostFound.js` data, Lost/Found tabs).
8. After each step: test checklist (light + dark, mobile + desktop, console), 2–4 interview questions (added to the bank), commit message suggestion (e.g. `Day 13: ticket checkbox in Create Listing`).

Concepts expected: checkbox/`checked`, conditional groups of fields, cross-field validation (compare two numbers), `datetime-local`, extending an object state, conditional badges/info, filtering on a boolean flag.

---

## 11. Instructions for the Next Chat

- **Language/tone:** Hinglish (Roman script), friendly mentor, "bhai" is fine. Beginner learning MERN while building. If she's frustrated or uses strong words, stay calm, simplify; don't mirror or over-apologise. She sometimes dictates in Hindi (Devanagari) — dictation can be garbled; ask her to restate the key point if unclear. Reply in Hinglish Roman. She answers in short lines; accept the idea, then refine precision.
- **Teaching style (very important):** ONE small step at a time. Concept first (simple analogies work: WiFi router for Context, photocopy of a register for `.filter()`), then a small task, then wait for her result. When she says "nahi samajh aa raha", "kaha karna hai", "kaise hoga", "code tum hi de do" or "blank nahi aa raha": shrink the step, show the surrounding code with markers, and if she's still stuck give the **complete updated file** (she asked for this for `CreateListing.jsx` and it worked well). Boilerplate/styling can be given in full; for logic, guide her first.
- She often pastes several files in one block or edits in the wrong place; state **which file** each edit goes in, remind her to check the VS Code tab name, ask for one file per code block, and check pasted files for missing lines (e.g. the missing `success` state).
- Grade honestly and kindly. **Interview answers are deferred to the project end by her choice** — still list 2–10 short questions after each day and add them to the bank in this file; give a model answer when she says "nahi pata" but don't nag.
- After every change tell her **exactly what to test** (light + dark, mobile + desktop, console errors).
- Suggest a Git commit message per step; verify push by asking for `git status` output.
- **Never rebuild from scratch; no whole-file rewrites** unless the file is small/new or she asks (she may ask for the full file when confused). Ask her to paste the current file before editing.
- Don't claim to have run/tested code; you can't see her screen or generate images (she uses Gemini).
- **Do not repeat completed work:** theme Context, theme-aware hero, logo, Marketplace, Dashboard basics, Resource Details, Create Listing basics.
- **Preserve decisions:** React + Vite (JS), Tailwind CSS v4 (`@theme` tokens brand-50/100/500/600/700, night, night-card; Inter + Poppins via `font-heading`), class-based dark mode on `<html>`, Layout + `Outlet`, dummy data in `src/data/*.js` as **named exports**, 7 PRD-based categories, lucide-react icons, full Tailwind class names (no dynamic building), pattern: keep light class and append `dark:` classes, honest copy (no fake counts/ratings/trust scores/environmental numbers/activity; PRD forbids invented metrics, AI-invented listings, ownership/identity guarantees; don't label non-AI features as AI/SmartMatch; the form says "demo only" until the backend exists).
- Environment: Windows, VS Code, `C:\Users\ASUS\OneDrive\Desktop\Campus_Loop` (app in `client/`), `localhost:5173`, repo `anjaligupta061/CampusLoop`, branch `main`.
- Start of next session, in order: (1) brief greeting, (2) `git status` + `git log --oneline -5`, (3) paste `CreateListing.jsx`, (4) confirm Marketplace "+ Create Listing" works and ask the ticket-kinds decision, (5) begin Day 13 Step 1.

---

## 12. Quick Status Table

| Area | Status |
|---|---|
| Routing, Layout, Navbar + mobile menu | Done |
| Theme toggle + Context + localStorage | Done |
| Hero light/dark + logo | Done (logo bg fix [UNVERIFIED]) |
| Landing page | Done (UI; parts UI-only) |
| Marketplace (grid, search, type + category filters, empty state, Create Listing link) | Done, tested; link test [UNVERIFIED] |
| Dashboard (stat cards, explore listings, empty-state boxes) | Done, tested |
| Resource Details (`/marketplace/:id`, not-found, card title link) | Done, tested |
| Create Listing form (validation, success message, reset, clean object) | **Done, tested, pushed (Day 12); saves nothing (demo)** |
| Tickets (checkbox, fields, price cap, "Tickets only") | **Next — Day 13, not started** |
| Lost & Found UI, Need Board, Profile | Not started |
| Aurora, hero watermark crop, dark-mode gaps, dead `App.css` | Pending |
| Backend, auth, DB, Socket.IO, AI features, admin, deployment | Not started |