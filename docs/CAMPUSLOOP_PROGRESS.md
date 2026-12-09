# CAMPUSLOOP — PROGRESS & SESSION HANDOFF

> Last updated: 8 December 2026 (end of Day 16; frontend phase effectively finished; Day 17 = backend start)
> Companion docs: `CAMPUSLOOP_MASTER_HANDOFF.md` (history Day 1 → mid-Day 8), `PROJECT_CONTEXT.md`, PRD v3.0.
> Labels: **[VERIFIED]** = seen in pasted code/terminal output, or confirmed by Anjali in chat. **[REPORTED]** = she said "done" but the final code/output was not pasted. **[UNVERIFIED]** = instructed but never confirmed. **[OPEN]** = undecided.

---

## 1. Current Status

- **Project:** CampusLoop (MERN campus resource-sharing platform), Anjali's main resume project, built in mentor mode.
- **Phase:** Phase 1 (Frontend with dummy data) is essentially complete. **Backend not started.**
- **Done:** Days 1–8 (foundation, theme, landing), Day 9 Marketplace, Day 10 Dashboard, Day 11 Resource Details, Day 12 Create Listing form, **Day 13 Lost & Found list, Day 14 Report Lost/Found form, Day 15 Need Board + Post Need form, Day 16 Profile + polish** (all reported done by her; commits verified, see Section 9).
- **Next:** **Day 17 — Backend start** (see Section 10). She decided: "aaj frontend ka bacha kaam nipta do, kal se backend."
- **Overall:** ~16 of the planned 50 days (plan is flexible, may stretch to 55–60).
- **Tickets feature: CANCELLED** (7 Dec 2026), removed from the project entirely. Do not bring it back.

---

## 2. Codebase Verification History

- Early: `CampusLoop_Full_Source.txt` verified (Theme Context, React 19, Vite 8, react-router-dom 7, Tailwind 4 via `@tailwindcss/vite`, lucide-react).
- Pasted and seen this session [VERIFIED]: `CreateListing.jsx` (final Day 12), `Profile.jsx`/`Messages.jsx`/`LostFound.jsx`/`NeedBoard.jsx` placeholders (before edits), `App.jsx` (routes below), `Dashboard.jsx`, `NotFound.jsx`, `Marketplace.jsx` (before Step 3 edits), `Navbar.jsx`, `ListingCard.jsx`, `Button.jsx`, `CategoryCard.jsx`, `Home.jsx`, `ResourceDetails.jsx`, `index.html`.
- **Routes in `App.jsx` [VERIFIED as pasted, before the Dashboard rename]:** `/`, `/dashboard`, `/marketplace`, `/marketplace/:id`, `/create-listing`, `/lost-found`, `/need-board`, `/messages`, `/profile`, `/login`, `/report-lost-found`, `/post-need`, `*` (NotFound). All under `<Route element={<Layout />}>`.
- **Not seen after edits (known only from code the mentor supplied + her "done"):** final `LostFound.jsx`, `lostFound.js`, `ReportLostFound.jsx`, `needs.js`, `NeedBoard.jsx`, `PostNeed.jsx`, `user.js`, `Profile.jsx`, `Messages.jsx`, and the edited versions of the polish files.
- **Stray import found in `Home.jsx`:** `import { isDraft } from '@reduxjs/toolkit'` (accidental VS Code auto-import, unused). Redux is not part of this project. Removal instructed, not confirmed. Also check `client/package.json` for an unintended `@reduxjs/toolkit` dependency [UNVERIFIED].

Old discrepancy list status:
| Finding | Status |
|---|---|
| `DashBoard` vs `Dashboard` naming | Fixed in `App.jsx` (import + route) [REPORTED] |
| Dark-mode gaps (NotFound, Marketplace h1, Navbar mobile menu, ListingCard badge/text, Button secondary) | Fixed [REPORTED] |
| Rent price without period | Fixed: `₹N/day` in `ListingCard` and `ResourceDetails` [REPORTED] |
| `CategoryCard` doesn't preselect category | Implemented via `?category=` + `useSearchParams` [REPORTED]; typo `useSe` error appeared, fix instructed, **not confirmed** |
| Placeholder text "Landing page yahan banega." | Removed from LostFound, NeedBoard, Messages [REPORTED]; check all pages once |
| `index.html` title "client" + default favicon | Title/favicon edit instructed [UNVERIFIED] |
| `console.log(isDark)` in `Home.jsx` | Removal instructed [UNVERIFIED] |
| `App.css` dead file | Not touched |
| `docs/` nested duplicate "Continuity Pack" | Not touched |
| `listings.js` possible leftover `export default` | [UNVERIFIED] |
| Mixed indentation in `CreateListing.jsx`, `Dashboard.jsx`, `ResourceDetails.jsx` (fixed there) | Cosmetic; `Shift + Alt + F` |

---

## 3. Everything Completed

### Days 8–12 (tested earlier)
Theme-aware hero + logo; Marketplace (search, type buttons, category select, combined filters, empty state); Dashboard (`StatCard`, computed stats, honest empty boxes); Resource Details (`/marketplace/:id`, `useParams`, `.find()`, not-found early return, `priceText`); Create Listing (object state, `emptyForm`, generic `handleChange`, `errors`, `handleSubmit`, `Number(price)`, success + reset; saves nothing).

### Day 13 — Lost & Found list [REPORTED]
- `client/src/data/lostFound.js`: `export const lostFoundReports`, 5 dummy reports `{ id, title, type 'Lost'|'Found', category, location, date 'YYYY-MM-DD', status }` (3 Lost, 2 Found; statuses Open/Resolved/Returned; no sensitive details).
- `LostFound.jsx`: card grid with `.map` + `key`, `types` array + `selectedType` tabs, `statusStyles` lookup object (`statusStyles[report.status]`), ternary empty state, `search` state; filter `(selectedType === 'All' || report.type === selectedType) && title.toLowerCase().includes(search.toLowerCase())`.

### Day 14 — Report Lost/Found form [REPORTED]
- Decision (hers): separate page **`/report-lost-found`** (Option A), "+ Report Item" `<Link>` on Lost & Found.
- `ReportLostFound.jsx`: `emptyForm {title, type:'Lost', category, location, date}`, `form`/`errors`/`success` states, generic `handleChange` that clears that field's error, `handleSubmit` (`preventDefault`, `setSuccess(false)`, `newErrors`, valid if `Object.keys(newErrors).length === 0`), on valid `const report = { ...form, status: 'Open' }`, `console.log`, success message ("Report submitted! (Demo only...)"), reset. `status` is added by code, not a form field. Nothing saved.
- Step 7 "← Back to Lost & Found" link: instructed; whether she added it is [UNVERIFIED].

### Day 15 — Need Board [REPORTED]
- `client/src/data/needs.js`: `export const needs`, 4 dummy needs `{ id, title, category, budget, duration, location, status 'Open'|'Fulfilled' }` (`budget: 0` = "Budget not set", no fake prices).
- `NeedBoard.jsx`: search + cards + `statusStyles` (Open green, Fulfilled blue) + empty state + "+ Post Need" link.
- `PostNeed.jsx` at **`/post-need`**: fields title, category, budget (optional), duration (text), location; budget valid if empty or `Number > 0`; submit builds `{ ...form, budget: form.budget === '' ? 0 : Number(form.budget), status: 'Open' }`; success + reset; back link to `/need-board`. Nothing saved. Button issue (missing `NeedBoard.jsx` edit) was found and fixed.

### Day 16 — Profile + polish
- `client/src/data/user.js`: `export const currentUser = { name, email, college, location }` (dummy; she should keep the email fake since it goes to GitHub).
- `Profile.jsx`: avatar initial (`charAt(0).toUpperCase()`), name/email/college/location card, `emptySections` array (My listings, Borrowing history) rendered via `.map` as honest dashed empty boxes, "Demo profile" note. No trust score/ratings.
- `Dashboard` naming: `App.jsx` import changed from `DashBoard` to `Dashboard` [REPORTED]. `Dashboard.jsx` file and function were already correct.
- Dark-mode fixes [REPORTED]: `NotFound.jsx` (English copy + `dark:`), `Marketplace.jsx` h1, `Navbar.jsx` (mobile menu bg/border/links, toggle button colour), `ListingCard.jsx` (type badge light colours, text colours), `Button.jsx` (secondary dark variant).
- `CategoryCard.jsx`: link is `/marketplace?category=${encodeURIComponent(name)}`; `Marketplace.jsx` uses `useSearchParams` and `searchParams.get('category') || 'All'` as initial state [REPORTED; see typo bug below].
- Rent label: `else if (type === 'Rent') priceText = \`₹${price}/day\`` placed after the Free/undefined checks [REPORTED].
- `Messages.jsx`: honest UI shell (Conversations panel "No conversations yet." + dashed "Select a conversation" panel, `md:grid-cols-3`), no fake chats [REPORTED].
- `index.html`: title → "CampusLoop | One Campus. Shared Resources. Your Loop."; favicon → copy `src/assets/logo.png` to `client/public/favicon.png` and point `<link rel="icon" type="image/png" href="/favicon.png">` [UNVERIFIED].

---

## 4. Files Created / Modified / Deleted (Days 13–16)

**Created:** `client/src/data/lostFound.js`, `client/src/pages/ReportLostFound.jsx`, `client/src/data/needs.js`, `client/src/pages/PostNeed.jsx`, `client/src/data/user.js`, `client/public/favicon.png` [UNVERIFIED].

**Modified:** `client/src/pages/LostFound.jsx`, `client/src/pages/NeedBoard.jsx`, `client/src/pages/Profile.jsx`, `client/src/pages/Messages.jsx`, `client/src/pages/NotFound.jsx`, `client/src/pages/Marketplace.jsx`, `client/src/pages/ResourceDetails.jsx`, `client/src/components/Navbar.jsx`, `client/src/components/ListingCard.jsx`, `client/src/components/Button.jsx`, `client/src/components/CategoryCard.jsx`, `client/src/App.jsx`, `client/index.html` [UNVERIFIED], `client/src/pages/Home.jsx` (cleanup) [UNVERIFIED], `docs/CAMPUSLOOP_PROGRESS.md`.

**Deleted:** none (dead `client/src/App.css` still exists).

---

## 5. Concepts Learned

Earlier (Days 1–12): context/theme, breakpoints, `key`, `.filter()`, `.includes()`/`.toLowerCase()`, derived state, `&&`/`||` with brackets, conditional rendering, empty states, controlled inputs/selects, default vs named exports, dynamic routes + `useParams`, `.find()`, `<Link>` vs `<a>`, object state for forms, spread + computed key, `setState` replaces, input values are strings, select placeholder `value=""`, validation with `newErrors`, `preventDefault`, clearing errors on typing, frontend validation is UX and backend must repeat it, `emptyForm` outside component.

Days 13–16 (mostly applied by pattern reuse; she usually asked for the full code):
- Reusing one pattern across modules (tabs + search + `.filter()`; object-state forms three times: Create Listing, Report, Post Need).
- Lookup object for UI variants (`statusStyles[status]`, bracket notation).
- Constants outside the component (`types`, `statusStyles`, `emptySections`, `emptyForm`).
- Ternary-with-JSX empty state; two filter conditions combined with `&&`.
- `type="date"` returns `'YYYY-MM-DD'`.
- Optional field validation (`form.budget !== '' && Number(...) <= 0`), converting empty to `0`.
- Fields the system adds vs fields the user fills (`status: 'Open'`).
- Separate modules → separate data files; PRD privacy rule for Found items.
- Dummy "current user" object vs array (`currentUser.name` vs `.map`).
- Avatar initial with `charAt(0)`.
- Query strings: `useSearchParams`, `searchParams.get('x') || default`, `encodeURIComponent` for spaces.
- `if / else if` order matters (Free before Rent).
- Light + `dark:` class pairs: a `dark:` class alone is not enough.
- Honest UI shells (no fake chats/metrics).
- Reading errors: `useSe` import typo → "does not provide an export named...".
- Git: "modified" vs "untracked"; `q` exits the pager; OneDrive `Deletion of directory '.git/objects/xx' failed` is a harmless cleanup failure (answer `n`); "LF will be replaced by CRLF" is a harmless Windows warning.
- Windows is case-insensitive: renaming `DashBoard` ↔ `Dashboard` needs care (here only the import name was wrong).

---

## 6. Interview Question Bank (answers deferred by choice)

**Anjali's decision (21 Nov 2026):** she answers ALL interview questions together **at the end of the project**. Don't pressure her; keep adding questions; at the end run a mock interview with model answers.

Answered and graded so far (cumulative): shared `listings` array benefit; `.filter()`; `&&` + brackets; empty-state UX; `e.target.value`; `.toLowerCase()`; `||` short-circuit; `slice(0,2)`; `StatCard` changes with data; `useParams` id is a string; no fake entries in empty boxes; `<Link>` vs `<a>` (twice); route without `:id`; `...form` removed (half right); category dropdown (refined); price quotes (refined); `Number()` on price; **Day 13: `key={report.id}` → "uniquely identify" (correct)**.

**Pending (revisit at the end):**
- Days 8–12: same lists as before (hero theme image, `slice(0,4)`, `lg:`/`key`; `filteredListings` not in state, option `value` match, `.filter()` mutation; named vs default imports, reusable `StatCard`, derived counts, `links` array; `:id`/`useParams`/`.find()`/`Number(id)`/early return/`priceText`; Day 12 form questions: object state, spread + `[name]`, `...form` removed, string values, `value=""` placeholder, backend re-validation, `emptyForm` outside, new `listing` object, one `handleChange`, clearing errors).
- **Day 13:** why `filteredReports` isn't state; `onClick={() => setSelectedType(t)}` vs `onClick={setSelectedType(t)}`; `statusStyles[report.status]` brackets; `.toLowerCase()` both sides; why empty state; tabs + search with `&&` and brackets; `type`/`status` spelling must match; why Lost & Found has its own data file.
- **Day 14:** `<Link>` vs `<a>` for "+ Report Item"; why `emptyForm` is outside; why `name="title"` is required; why `status` isn't a form field; what happens without `e.preventDefault()`; what `setErrors({ ...errors, [name]: '' })` does; meaning of `Object.keys(newErrors).length === 0`.
- **Day 15:** why `form.budget !== ''` for optional budget; why budget `0` shows "Budget not set" not "₹0"; why `Number()` on submit; what is the same across the three forms.
- **Day 16:** `currentUser` object vs `listings` array (when `.map()`); why array + `.map()` for the two Profile boxes; why `searchParams.get('category') || 'All'`; why `encodeURIComponent`; why `if / else if` order matters in `priceText`; why `dark:` classes need light-mode counterparts; why Messages has no fake chats; why favicon lives in `public/`.
- Resume talking points: single source of truth, derived data not state, honest UI without fake metrics, dynamic routes, query-string filters, reusable components, controlled forms with generic handler, lookup objects, combined filters, frontend + planned backend validation, separate modules.

---

## 7. Bugs, Errors, Unfinished

**Bugs this session:**
- `Uncaught SyntaxError ... does not provide an export named 'useSe'` in `Marketplace.jsx:3` (incomplete `useSearchParams` import). Fix given (`import { Link, useSearchParams } from 'react-router-dom'`). **Whether she fixed and saved it before commit `ac9a761` is [UNVERIFIED]** (working tree was clean, so whatever was on disk is committed). Verify by opening Marketplace and clicking a Home category card.
- NeedBoard "+ Post Need" button missing: `NeedBoard.jsx` edits hadn't been applied; fixed with the full file.
- OneDrive: `Deletion of directory '.git/objects/00' failed. Should I try again? (y/n)` after commit. Harmless; answer `n`. Project folder is inside OneDrive (see Open decisions).
- Pattern: every `git commit` this session reported "nothing to commit, working tree clean" while `git push` still pushed new commits, meaning the commits were already created before the mentor's command ran. Final state was correct each time.

**Unverified items to check at the start of next session:**
1. `Marketplace.jsx` `useSearchParams` typo fixed and saved; category preselect works.
2. `Home.jsx`: `isDraft` import and `console.log(isDark)` removed; check `package.json` for `@reduxjs/toolkit`.
3. `index.html` title and `public/favicon.png` link working.
4. Marketplace "+ Create Listing" button and Lost & Found "+ Report Item" button (pending since Day 12 / Day 14).
5. Back link on `ReportLostFound.jsx`; `listings.js` default-export leftover.
6. No page still shows "Landing page yahan banega."

**Still UI-only (don't treat as complete):** Home `SearchBar`, `ActionCard`s (no onClick), `SaveButton` (local state), `Login` (no validation/backend, no Navbar link), no Register page, no Notifications page. Create Listing / Report / Post Need forms validate and `console.log` only; **nothing is saved or shown in lists.** Marketplace has no price/condition/sort filters; no images/descriptions; Lost & Found and Need Board cards aren't clickable (no details pages, claims, responses); Profile and Dashboard show no real user data; Messages is a shell. Pages are publicly reachable (protect after auth).

**Optional frontend polish left (can wait):** Marketplace price/condition/sort, Lost & Found details page, clickable listing image, Aurora background, hero watermark crop, loading/error states + toast (better with backend), delete dead `App.css`, format mixed indentation.

**Open decisions:** hero card vs edge-to-edge; Layout `py-8` vs `py-4`; **project lives inside OneDrive (`C:\Users\ASUS\OneDrive\Desktop\Campus_Loop`)**: with a backend, `node_modules` and `.git` inside OneDrive can cause sync/delete errors and slowness. Options: move the project outside OneDrive (e.g. `C:\Projects\Campus_Loop`, steps to be given carefully, never destructive) or pause OneDrive sync. Not decided.

---

## 8. Exact Stopping Point

- Day 16 finished and pushed. Frontend phase wrapped. Last commit `ac9a761` verified; working tree clean.
- Last thing she asked: "progress update karo". She had been asked to do small cleanups (Home `console.log`, delete `App.css`, check placeholders, format) and pending tests; she did not report them.
- No backend code exists: no `server/` folder, no Express, no MongoDB account, no `.env`.

---

## 9. Roadmap Status, Decisions & Git

**Decisions this session:**
1. Tickets cancelled (project-wide).
2. Report form as its own page; Need Board post form as its own page.
3. New reports/needs always `status: 'Open'`, added in code.
4. Phase 1 finished on Day 16; **backend starts Day 17** (her choice, after doing the polish today).
5. **Teaching-style change:** on Day 13–16 she repeatedly asked for full code ("code do", "blanks mat bataya karo"). The mentor promised the logic-writing style would return from Day 16, but she kept asking for code and then said "joh joh karna hai karwa doh". Current practice: concept in a few lines + complete code + "what's new" + test checklist. For backend, keep that but explain each new idea (Express, Mongoose, JWT) clearly, and offer a small optional task so learning doesn't vanish.

**Roadmap (50 days @ ~2 hrs/day, flexible):**
- Phase 2 Backend & Auth (≈ Days 17–23): Express server, MongoDB Atlas + Mongoose, User schema, register (bcrypt), login (JWT), auth + role middleware, frontend Login/Register + Axios + AuthContext, protected routes + Profile API.
- Phase 3 Marketplace backend; Phase 4 Lost & Found backend (claims, approve/reject, handover); Phase 5 Socket.IO chat, notifications, LoopBack, Need Board backend; Phase 6 SmartMatch, AI Listing Assistant, LoopTrust, LoopImpact; Phase 7 Admin, security, testing, deployment, README/resume/mock interview.
- Accounts needed: MongoDB Atlas (Day 17/18), Cloudinary (image storage), AI API key, hosting.
- Replace dummy data with real API data as each backend module lands; forms must then save for real.

**Git [VERIFIED by her terminal output]:**
- Branch `main`, up to date with `origin/main`, working tree clean after the last push.
- Verified commits (newest first):
  - `ac9a761` Day 16: dark-mode fixes, category preselect, rent price label, Messages shell, page title
  - `4a2e51d` Day 16: Profile page with dummy user, empty-state sections, Dashboard rename
  - `4a899a0` Day 15: Need Board list and Post Need form with validation
  - `e186c0c` Day 14: Report Lost/Found form with validation
  - `f2ab07c` Day 13: Lost & Found list with tabs, search, status badges and empty state
  - `a3a0a1b` Update progress handoff after Day 12
- This progress file itself is not committed yet. Habit: one commit per day. Never suggest destructive commands (`reset --hard`, `clean -fd`, `--force`).

---

## 10. NEXT TASK — Day 17: Backend start

**Before coding (start of next session):**
1. `git status` + `git log --oneline -5`. Commit this progress file (suggested: `Update progress handoff after Day 16`).
2. Quick checks from Section 7 (typo fix, favicon, buttons, Home cleanup). Fix anything broken first.
3. Decide the OneDrive question (move project vs keep). Do this BEFORE `npm install` in the server folder.

**Step 1 — Folder + safety:** create `server/` next to `client/` (monorepo). Root or server `.gitignore` must include `node_modules/` and `.env` **before the first server commit**. Explain why secrets never go to GitHub.
**Step 2 — Init:** `npm init -y`, install `express`, `mongoose`, `dotenv`, `cors`; dev: `nodemon`. Set `"type": "module"` (ES modules, same import syntax as the frontend) and scripts `dev`/`start`.
**Step 3 — First server:** `server/index.js` with Express, `express.json()`, `cors`, `GET /api/health` returning `{ status: 'ok' }`. Test in browser (`localhost:5000/api/health`). Concepts: what a server/route/request/response is, REST, ports, middleware.
**Step 4 — MongoDB Atlas:** she creates a free account/cluster, DB user, network access, copies the connection string into `server/.env` (`MONGO_URI`, `PORT`), never pasted in chat. Connect with Mongoose; log "MongoDB connected".
**Step 5 — User schema + model** (`name`, `email` unique, `passwordHash`, `college`, `location`, `role` student/admin, timestamps). Then Day 18: register (bcrypt), login (JWT), auth + role middleware.
**Step 6 — Test:** use Thunder Client/Postman or `curl`; commit (`Day 17: Express server, MongoDB connection, User model`) and verify push.

Teach: one small step at a time, concept first, then complete code, then exact test. Add Day 17 interview questions (what is Express/middleware/REST, why `.env`, why `.gitignore`, what is Mongoose schema).

---

## 11. Instructions for the Next Chat

- **Language/tone:** Hinglish (Roman script), friendly mentor, "bhai" is fine. Beginner learning MERN while building. If frustrated, stay calm and simplify; don't mirror or over-apologise. She sometimes dictates in Hindi (Devanagari); ask her to restate if garbled. She answers in short lines; accept the idea, then refine.
- **Teaching style:** ONE small step at a time. She mostly wants complete code ("code do/doh", "tum hi batao"). Practice that worked: short concept, complete updated file with "what's new", exact test checklist, one "chhota sawaal" (answers deferred). Keep teaching the concept so understanding doesn't vanish. For files you haven't seen, ask her to paste them (one file per code block) or give only a targeted edit; don't invent whole files. Always name the file and remind her to check the VS Code tab.
- **Verify, don't assume:** she often skips pasting git output or says "done" without details. Ask for `git status` / `git log --oneline -3` after each commit and don't claim success without it. Watch for typos in her edits (e.g. `useSe`), missing state lines, wrong-file edits.
- After every change tell her **exactly what to test** (light + dark, mobile + desktop, console/terminal errors; for backend: how to call and what response to expect).
- Don't claim to have run code; you can't see her screen.
- **Do not repeat completed work** (Section 3). **Do not bring back tickets.**
- **Preserve decisions:** React + Vite (JS), Tailwind CSS v4 (`@theme` tokens brand-50/100/500/600/700, night, night-card; Inter + Poppins via `font-heading`), class-based dark mode on `<html>`, Layout + `Outlet`, dummy data in `src/data/*.js` as named exports (to be replaced by the API), 7 PRD categories, lucide-react, full Tailwind class names (no dynamic building), keep light classes + append `dark:`, honest copy (no fake counts/ratings/trust scores/impact numbers/chats; PRD forbids invented metrics, AI-invented listings, ownership/identity guarantees; no non-AI feature labelled AI/SmartMatch; forms say "demo only" until saving works), Lost & Found separate from Marketplace, no sensitive identifying info in public Found reports, backend must repeat all frontend validation.
- **Security reminders for backend:** never commit `.env`; never paste secrets/connection strings in chat; hash passwords with bcrypt; role checks server-side; rate limiting later.
- **Environment:** Windows, VS Code, PowerShell, `C:\Users\ASUS\OneDrive\Desktop\Campus_Loop` (app in `client/`), `localhost:5173`, repo `anjaligupta061/CampusLoop`, branch `main`. OneDrive causes harmless `.git/objects` deletion prompts (answer `n`).
- **Start of next session, in order:** (1) brief greeting, (2) `git status` + `git log --oneline -5`, (3) Section 7 unverified checks, (4) OneDrive decision, (5) begin Day 17 Step 1.

---

## 12. Quick Status Table

| Area | Status |
|---|---|
| Routing, Layout, Navbar + mobile menu, theme toggle | Done (dark-mode gaps fixed [REPORTED]) |
| Landing page | Done (parts UI-only; `Home.jsx` cleanup [UNVERIFIED]) |
| Marketplace (grid, search, type/category filters, `?category=` preselect, Rent `/day`) | Done; typo fix [UNVERIFIED]; no price/condition/sort |
| Dashboard, Resource Details | Done (basic) |
| Create Listing form | Done; saves nothing |
| Lost & Found list + Report form | Done (Days 13–14); saves nothing; no details/claims |
| Need Board list + Post Need form | Done (Day 15); saves nothing; no responses |
| Profile (dummy user + empty boxes) | Done (Day 16) |
| Messages | UI shell only |
| `index.html` title/favicon | [UNVERIFIED] |
| Login | UI only; Register and Notifications pages don't exist |
| Tickets | CANCELLED |
| Backend, auth, DB, Socket.IO, AI features, admin, deployment | **Not started — Day 17 next** |