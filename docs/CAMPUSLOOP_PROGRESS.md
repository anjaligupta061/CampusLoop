# CAMPUSLOOP — PROGRESS & SESSION HANDOFF

> Last updated: 18 December 2026 (end of Day 30; Phase 3 Marketplace backend complete; Day 31 = Phase 4 starts with Resource Requests)
> Companion docs: `CAMPUSLOOP_MASTER_HANDOFF.md` (history Day 1 → mid-Day 8), `PROJECT_CONTEXT.md`, PRD v3.0.
> Labels: **[VERIFIED]** = seen in pasted code/terminal output or confirmed by Anjali in chat. **[REPORTED]** = she said "done/passed" but no output/code was pasted. **[UNVERIFIED]** = instructed but never confirmed. **[OPEN]** = undecided.

---

## 1. Current Status

- **Project:** CampusLoop (MERN campus resource-sharing platform), Anjali's main resume project, built in mentor mode.
- **Phase 1** (frontend, dummy data) done Day 16. **Phase 2** (Backend & Auth) done Day 23. **Phase 3** (Marketplace backend) done Day 30.
- **Working end-to-end with real data:** register/login (JWT), AuthContext, protected routes, real Profile + edit, listings (create with up to 3 Cloudinary photos, list with search/category/type/condition/price/sort/pagination, details, owner-only edit + delete), saved listings (hearts), Dashboard stats + saved section, Home featured listings.
- **Still dummy / not built:** Lost & Found, Need Board (lists + forms use `src/data/*.js` and only `console.log`), Messages (UI shell), requests/transactions, notifications, LoopBack, SmartMatch, AI assistant, LoopTrust, LoopImpact, admin.
- **Next:** **Day 31 — Resource Requests backend (Phase 4)**, Section 10.
- **Overall:** ~30 of ~55 planned days.
- **Tickets: CANCELLED.** Do not bring back.
- **Progress file in repo is STALE (Day 22).** Replace `docs/CAMPUSLOOP_PROGRESS.md` with this version and commit first thing.

---

## 2. Codebase Verification History

- Earlier frontend files verified by paste (Days 11–21). In Days 23–30 she pasted back only: `Home.jsx` (final-ish), `SaveButton.jsx` (old), `Dashboard.jsx` (old), plus terminal outputs. Everything else is known from mentor-supplied code + her "done".
- **Known only from mentor-supplied code (never pasted back):** `server/index.js`, `server/models/User.js` (now with `savedListings`), `server/models/Listing.js`, `server/routes/auth.js`, `users.js`, `listings.js`, `server/middleware/auth.js`, `server/config/cloudinary.js` (a screenshot of the OLD OneDrive copy showed the signed version with folder `Campus_Loop/listings`), `client/src/api.js`, `AuthContext.jsx`, `ProtectedRoute.jsx`, `Navbar.jsx`, `Login.jsx`, `Register.jsx`, `Profile.jsx`, `CreateListing.jsx` (with Day 28 edits), `EditListing.jsx`, `ResourceDetails.jsx`, `Marketplace.jsx`, `SaveButton.jsx`, `Dashboard.jsx`, `App.jsx`.
- Server deps: express ^5.3.0, mongoose ^9.13.3 (no `next` in `pre('validate')` hooks), dotenv, cors, nodemon (dev), bcryptjs, jsonwebtoken, multer, cloudinary. Client: axios.
- Environment: Node v24.17.0, Windows, PowerShell, VS Code. Atlas Cluster0 (M0, AWS Mumbai), database `campusloop`.

---

## 3. Everything Completed

### Days 1–22 (see earlier history, unchanged)
Frontend with dummy data (Days 1–16); backend start, Register, Login/JWT, middleware, Axios, AuthContext, protected routes, `PUT /users/me` (Days 17–22). Commits up to `b2b5bbe`, progress `e4c6ffb`.

### Day 23 — Real Profile (`14db12e`, verified)
`AuthContext` gained `updateUser(newUser)`. `Profile.jsx` reads `user` from `useAuth()`, shows avatar initial/name/email/college/location, Edit profile form (name required; email disabled), `api.put('/users/me')`, then `updateUser` so Navbar updates without refresh; honest empty boxes (My listings, Borrowing history). Cleanup (Home stray import/console.log, dummy `data/user.js`, `App.css`) [REPORTED]. Tests passed [REPORTED].

### Day 24 — Listing model (`5704ccd`, verified)
`server/models/Listing.js`: exports `LISTING_TYPES` (Sell/Rent/Lend/Giveaway), `CATEGORIES` (7), `CONDITIONS` (Like new/Excellent/Good/Fair), `STATUSES` (Available/Reserved/Closed). Fields: title (≤100), description (≤1000), category, type, price (min 0), condition, location (≤100), images `[String]`, status (default Available), owner (ObjectId ref User, indexed), timestamps. `pre('validate')`: Sell/Rent need price > 0; Lend/Giveaway must be 0 (Rent price = per day). Temporary `testListing.js` ran 7 cases correctly (verified output) and was deleted.

### Day 25 — Create listing API (`f94fd30`, verified)
`server/routes/listings.js` `POST /api/listings` (auth): whitelist of body fields, `owner` from `req.user.id` only, `ValidationError` → `400` with joined messages. `CreateListing.jsx` connected (loading, serverError, reset on success, description field). Tests passed [REPORTED].

### Day 26 — List listings (`76afa2e`, verified)
`GET /api/listings` (public): search (regex escaped, case-insensitive on title), category/type validated against enums, pagination (`page`, `limit` ≤ 50, default 12, returns `total`, `totalPages`), excludes status Closed, `populate('owner','name')`. `Marketplace.jsx` loads from API: debounce (300 ms), `ignore` flag in effect, loading/error/empty states, Previous/Next, `?category=` preselect kept. Browser tests not explicitly reported [UNVERIFIED].

### Day 27 — Details + owner-only edit/delete (`7a03138`, verified)
`GET /api/listings/:id` (public, `isValidObjectId` → 404), `PUT /:id` and `DELETE /:id` (auth + owner check → `403`; PUT uses `save()` so the price rule runs; whitelist excludes owner/status/images; Lend/Giveaway price forced to 0). `ResourceDetails.jsx` from API (loading/not-found/error), "Listed by", `isOwner` shows Delete (with `window.confirm`). Tests reported "done"; the other-user `403` test was never explicitly confirmed [UNVERIFIED].

### Day 28 — Cloudinary images (`da23e13`, verified)
- `multer` memory storage; limits 3 files, 5 MB each, JPG/PNG/WEBP only; `handleUpload` wrapper maps multer errors to clear `400` messages; route order `auth` → `handleUpload` → handler; images uploaded server-side, URLs saved in `images` (never taken from client body).
- `server/config/cloudinary.js`: **signed** upload via `cloudinary.uploader.upload_stream`, folder `Campus_Loop/listings`, secrets only in `server/.env` (`CLOUDINARY_CLOUD_NAME/API_KEY/API_SECRET`).
- `CreateListing.jsx`: file input (max 3, 5 MB client check), FormData submit, input reset via `key`; `ResourceDetails.jsx` shows all photos; `ListingCard` shows `images[0]`.
- **Cloudinary saga (explains decisions):** first account gave `Invalid Signature` (secret mismatch), then after new keys a persistent `403` on signed uploads even for a 1-pixel image. `curl` with a fake preset returned `Upload preset not found`, proving the cloud name and network were fine. Plan B (unsigned preset) was discussed; for interview quality she chose to retry signed first. **A new Cloudinary account/keys made `node testCloud.js` print `UPLOAD OK`**, so the signed approach is final. An unsigned-preset version of `cloudinary.js` was offered but should NOT be in the repo.
- Wrong-folder incident: she opened the OLD OneDrive copy; `npm install multer cloudinary`, `config/cloudinary.js` and Cloudinary keys landed there first. She then redid everything in `C:\Projects\Campus_Loop`. Final code is in the right folder (commit verified).
- Browser tests (photos on card/details, 4-photo error, no-photo listing) not explicitly reported [UNVERIFIED].

### Day 29 — Saved listings + dashboard/home from API (`e9469fe`, verified)
- `User.savedListings: [ObjectId ref Listing]`; login response includes `savedListings`.
- `GET /api/users/me/saved` (populated with owner name), `POST /api/users/me/saved/:listingId` (`$addToSet`, listing must exist), `DELETE ... ` (`$pull`). PowerShell output verified: duplicate POST kept one id, GET returned the listing, DELETE emptied it.
- `GET /api/listings/stats` → `{ total, free }` (declared BEFORE `/:id`); output seen `total 4, free 0`.
- `SaveButton.jsx` uses `useAuth()` (`savedListings` from context, `updateUser` on change, redirects to `/login` when logged out); `ListingCard` passes `id`. `Dashboard.jsx`: real stats, Saved listings section (refetch when saved count changes), Explore from API, honest empty boxes. `Home.jsx` featured from API. Frontend tests reported done [REPORTED].

### Day 30 — Filters, sort, edit UI (`157f222`, verified)
- `GET /api/listings` also supports `condition`, `minPrice`, `maxPrice` (invalid numbers ignored), and `sort` from a fixed whitelist (`newest`, `priceAsc`, `priceDesc`).
- `Marketplace.jsx`: condition dropdown, min/max price boxes (debounced with search), sort dropdown, Clear filters, page resets on filter change.
- `client/src/pages/EditListing.jsx` at `/edit-listing/:id` (protected route in `App.jsx`): prefilled form, owner check (UI) + server `403`, validation, `api.put`, back to details; "Edit listing" button on details for owner. Photos cannot be edited yet. Tests reported [REPORTED].

---

## 4. Files Created / Modified / Deleted (Days 23–30)

**Created:** `server/models/Listing.js`, `server/routes/listings.js`, `server/config/cloudinary.js`, `client/src/pages/EditListing.jsx`.
**Modified:** `server/models/User.js`, `server/routes/auth.js` (login returns `savedListings`), `server/routes/users.js` (saved routes), `server/index.js` (listings route), `server/package.json` + lock (multer, cloudinary), `server/.env` (Cloudinary vars, git-ignored), `client/src/context/AuthContext.jsx`, `Profile.jsx`, `CreateListing.jsx`, `ResourceDetails.jsx`, `Marketplace.jsx`, `Dashboard.jsx`, `Home.jsx`, `SaveButton.jsx`, `ListingCard.jsx`, `App.jsx`, `docs/CAMPUSLOOP_PROGRESS.md` (this file, uncommitted).
**Deleted:** `server/testListing.js` (instructed), `client/src/data/user.js` and `App.css` [REPORTED]. `server/testCloud.js`: instructed to delete; whether it exists in the repo is [UNVERIFIED].
**Possibly unused now:** `client/src/data/listings.js` (Dashboard/Home/Marketplace/Details no longer use it; check with search before deleting), `Input.jsx`.

---

## 5. Concepts Learned

Days 1–22: see earlier history (React state/forms/routing/context, Express, JWT, bcrypt, protected routes, etc.).

Days 23–30 (introduced with provided code; not yet mastered):
- Context as single source of truth (`updateUser` keeps Profile and Navbar in sync); `useEffect` to prefill a form.
- Mongoose schema rules: `enum`, `min`, `maxlength`, `ref` + `populate`, `pre('validate')` with `invalidate()` for cross-field rules; why model rules duplicate frontend validation.
- Whitelisting request fields; `owner` from token not body; `ValidationError` → `400`; `500` for unexpected.
- Authentication vs authorization (`403` owner check); `mongoose.isValidObjectId`; `save()` vs `findByIdAndUpdate` (hooks/validators).
- Query-string filtering, pagination (`skip`/`limit`/`totalPages`), regex escaping, debounce, `ignore` flag against stale responses, server-side filtering so pagination stays correct, fixed sort whitelist.
- Express route order (`/stats` before `/:id`).
- File upload: multer memory storage, limits and fileFilter on server, FormData, images stored as URLs not in the DB, signed vs unsigned Cloudinary uploads, secrets only server-side.
- `$addToSet` / `$pull` for idempotent array updates; storing ids not copies.
- Debugging method: read the real error line (`Invalid Signature` vs `403`), isolate with a tiny test script, `curl` to separate account/network from code.
- Git/environment: always check the prompt path (`C:\Projects\Campus_Loop`, not OneDrive); `git` commands from the repo root.

---

## 6. Interview Question Bank (answers deferred by choice)

**Anjali's decision (21 Nov 2026):** answers ALL interview questions together **at the end of the project** (mock interview ~Day 55). Don't pressure her; keep adding.

Answered and graded so far: shared `listings` array; `.filter()`; `&&` + brackets; empty-state UX; `e.target.value`; `.toLowerCase()`; `||` short-circuit; `slice`; `StatCard`; `useParams` is a string; no fake entries; `<Link>` vs `<a>`; route without `:id`; `...form` removed (half right); category dropdown; price as string; `Number()`; `key={report.id}`.

**Pending (revisit at end):**
- Days 8–22: earlier lists (see previous versions: hero theme, derived state, `:id`/`useParams`, form patterns, tabs/search, `name` attribute, optional budget, `searchParams`, Day 17–22 backend/auth/Context/ProtectedRoute questions).
- **Day 23:** why `updateUser` in context vs only local state; why email not editable; why whitelist 3 fields in `PUT /me`; why `useEffect` prefills the form.
- **Day 24:** why Lend/Giveaway price 0 in the model too; why `owner` is a `ref` id; what `enum` does; what `pre('validate')` does.
- **Day 25:** why `owner` from token; why whitelist body fields; `400` vs `500`; how `ValidationError` is detected and shown.
- **Day 26:** pagination with `skip`/`limit`; why debounce; why escape regex; what the `ignore` flag prevents; why `populate('owner','name')` only.
- **Day 27:** authentication vs authorization; why server owner check even with hidden button; `save()` vs `findByIdAndUpdate`; why `isValidObjectId`; why owner/status not editable.
- **Day 28:** why images are URLs not DB blobs; why server-side upload; `memoryStorage` and server-side limits; signed vs unsigned upload; why `auth` before `handleUpload`.
- **Day 29:** `$addToSet` vs `$push`; why `/stats` before `/:id`; ids vs copies for saved listings; why heart state comes from context; why stats via `countDocuments`.
- **Day 30:** filters on the server for pagination; fixed sort whitelist; frontend vs server owner check on edit; why a separate Edit page.
- Resume talking points: full-stack auth (bcrypt + JWT + Context + protected routes), REST CRUD with owner-only authorization, server-side validation, pagination/filtering/sorting, signed Cloudinary uploads with secrets management, idempotent MongoDB updates, honest UI.

---

## 7. Bugs, Errors, Unfinished

**Resolved this stretch:** wrong folder (OneDrive copy) opened twice (Day 28 screenshot showed `C:\Users\ASUS\OneDrive\...` prompt, `routes/` "missing"); running scripts from the wrong directory (`node testListing.js` from root); Cloudinary `Invalid Signature` then `403` (fixed by new account keys); `/register` earlier 404; `.git/objects` prompts (later stopped).

**Unverified — check at next session start:**
1. Browser tests for Days 26, 28 (photos), 29, 30 were only "done/passed" statements.
2. The other-user `403` tests (edit/delete someone else's listing) never explicitly reported.
3. `server/testCloud.js` should not exist in the repo (`git ls-files server | findstr testCloud`).
4. `git config gc.auto 0` was recommended; prompts stopped appearing.
5. Old OneDrive folder `C:\Users\ASUS\OneDrive\Desktop\Campus_Loop` is NOT yet renamed (`OLD_Campus_Loop_DO_NOT_USE`) or removed. Its `.env` holds MongoDB/JWT secrets and the old Cloudinary keys, synced to OneDrive. Rename soon (close VS Code first). Consider rotating the Atlas DB password and `JWT_SECRET` later.
6. Whether any unused `client/src/data/listings.js` / `Input.jsx` remain and are safe to delete.

**Known gaps (not bugs):**
- Deleting a listing leaves its photos on Cloudinary (store `public_id` to delete later).
- Edit page cannot change photos.
- Deleted listings can remain in some users' `savedListings` (GET filters out missing ones; cleanup `$pull` later).
- `/users/me` returns `_id`, login returns `id` (code uses `user._id || user.id`).
- Lost & Found, Need Board, Messages: still dummy/UI-only; forms Report and Post Need only `console.log`.
- `requireRole` is still unused.
- No rate limiting, helmet, or input sanitising yet (Day 51); `0.0.0.0/0` on Atlas must be tightened at deploy; delete test users/listings before deploy (`test@example.com` and others).
- JWT in `localStorage` (XSS risk; httpOnly cookie is the alternative).

**Open decisions:** hero card vs edge-to-edge; Layout `py-8` vs `py-4`; when to delete the old OneDrive copy; edit photos support.

---

## 8. Exact Stopping Point

- Day 30 finished, committed and pushed (`157f222`), working tree clean. She asked "progress update".
- Phase 3 complete. Phase 4 not started: no Request model/API yet.
- Run: backend `cd C:\Projects\Campus_Loop\server` → `npm run dev` (5000); frontend `cd C:\Projects\Campus_Loop\client` → `npm run dev` (5173).
- Demo login: `test@example.com` / `test12345` (name may be "Test User Updated"). Atlas has ~4 listings (e.g. "Books").

---

## 9. Roadmap Status, Decisions & Git

**Decisions this stretch:** signed Cloudinary upload (not unsigned preset) for interview quality; server-side upload only; fixed sort whitelist; edit as a separate page; photos not editable yet; saved listings stored on the user as ids; browsing pages public, create/edit/personal pages protected; teaching style = concept + complete code + test checklist (she mostly says "code do").

**Roadmap (flexible, ~2 hrs/day):**
- **Phase 4 (31–37):** 31 Request model + `POST` request (rules below); 32 owner approve/reject, requester cancel, "My requests"/"Incoming requests" UI; 33 Lost & Found model + report APIs + forms from API; 34 Lost & Found details + category/location/date filters; 35 claims (submit, approve/reject, handover confirm); 36 Need Board backend (post, respond, link listing, close); 37 buffer/cleanup.
- **Phase 5 (38–43):** Socket.IO chat, conversations/unread, notifications, LoopBack (due dates, return confirmation, overdue).
- **Phase 6 (44–48):** SmartMatch (rule-based, real listings only), AI Listing Assistant (user approves), LoopTrust, LoopImpact.
- **Phase 7 (49–55):** Admin (`requireRole('admin')`), security sweep (rate limiting, helmet), testing, deployment (Render/Railway + Vercel/Netlify), README/resume, mock interview.
- Accounts: Atlas done; Cloudinary done (new account, keys in `.env`); AI key ~Day 45; hosting ~Day 53. Out of scope: payments, mobile app, forums.

**Git [VERIFIED by her terminal output]:** branch `main`, up to date with `origin/main`, tree clean. Commits (newest first):
- `157f222` Day 30: price/condition filters and sort, edit listing page
- `e9469fe` Day 29: saved listings API and UI, Dashboard stats and Home from API
- `da23e13` Day 28: Cloudinary image upload for listings
- `7a03138` Day 27: listing details, owner-only edit/delete, ResourceDetails from API
- `76afa2e` Day 26: GET /api/listings with filters and pagination, Marketplace from API
- `f94fd30` Day 25: POST /api/listings, Create Listing connected to API
- `5704ccd` Day 24: Listing model with type-based validation
- `14db12e` Day 23: real Profile page with edit profile, cleanup
- `e4c6ffb` Update progress handoff after Day 22
- `b2b5bbe` Day 22, `9c75c74` Day 21, `9144aa7` Day 20, `6b62c43` Day 19, `ded32e0` Day 18, `953f9f5` Day 17
- This file update is **not committed yet**. Suggested message: `Update progress handoff after Day 30`.
- Habit: one commit per day, run git from `C:\Projects\Campus_Loop`. Before each commit `git status` must NOT list `.env` or `node_modules`. Never suggest destructive commands.

---

## 10. NEXT TASK — Day 31: Resource Requests (Phase 4)

**Before coding:** (1) open VS Code on `C:\Projects\Campus_Loop` only (prompt must not show OneDrive); (2) replace and commit this progress file; (3) rename the old OneDrive folder if not done; (4) start both servers; (5) quick checks from Section 7.

**Design (propose to her, then build step by step):**
- **Model `Request`:** `listing` (ref), `requester` (ref User), `owner` (ref User, copied from listing), `status` enum (`Pending`, `Approved`, `Rejected`, `Cancelled`, later `Active`/`Completed`/`Overdue`), `message` (≤300), `startDate`/`dueDate` (required for Rent/Lend; dueDate after today, not for Sell/Giveaway), timestamps.
- **Rules (server-side):** cannot request your own listing; listing must be `Available`; no second `Pending` request by the same user for the same listing; requester can cancel only their own `Pending`; only the listing owner can approve/reject; approving a Sell/Giveaway request can set listing `Reserved`; never trust `requester`/`owner`/`status` from the body.
- **Day 31 scope:** `server/models/Request.js`, `server/routes/requests.js` with `POST /api/requests` (auth), mounted in `index.js`; test with PowerShell (own listing → `400/403`, duplicate pending → `409`, valid → `201`, bad dates → `400`); small "Request this item" form/button on `ResourceDetails` for non-owners (message + dates for Rent/Lend). Day 32: owner approve/reject, requester cancel, "My requests" and "Incoming requests" pages (Profile or Dashboard section).
- Commit: `Day 31: Request model and create-request API`; verify with `git status` + `git log --oneline -3`.

Add Day 31 interview questions (why server-side rules for duplicates, status state machine, why copy `owner` onto the request, own-listing rule).

---

## 11. Instructions for the Next Chat

- **Language/tone:** Hinglish (Roman script), friendly mentor, "bhai" fine. Beginner learning MERN. She sometimes swears when frustrated: stay calm, explain, fix; don't mirror or over-apologise. Short replies ("done", "tests passed") are common: ask for outputs when they matter.
- **Teaching style:** one small step at a time; short concept → **complete code** (she usually says "code do") → "what's new" → exact test checklist → one "chhota sawaal" (answers deferred). For files not seen, ask her to paste (one per code block) or give targeted edits; never invent whole existing files. Always name the file and path.
- **Verify, don't assume:** ask for `git status` + `git log --oneline -3` after commits; don't claim success without it. Watch typos, wrong-folder mistakes (prompt must be `C:\Projects\Campus_Loop`), commands run from the wrong directory.
- **Security habits:** never paste `.env` values, connection strings, passwords, `JWT_SECRET`, Cloudinary secrets; check `git status` for `.env`/`node_modules`/test scripts before committing; backend repeats all frontend validation; authorization always server-side via `req.user.id`.
- **Do not repeat completed work** (Section 3). **No tickets.**
- **Preserve decisions:** React + Vite (JS), Tailwind v4 (`@theme` tokens brand-50/100/500/600/700, night, night-card; `font-heading`), class-based dark mode (light classes + `dark:`), Layout + `Outlet`, 7 PRD categories, honest copy (no fake counts/ratings/trust scores/impact numbers/chats; forms say "demo only" until saving works), Lost & Found separate from Marketplace, no sensitive info in public Found reports, SmartMatch/AI never invent listings, AI content needs user approval, signed Cloudinary uploads server-side, ES modules on the server (`.js` extensions in imports).
- **Environment:** Windows, PowerShell, VS Code, `C:\Projects\Campus_Loop` (`client/` 5173, `server/` 5000), repo `anjaligupta061/CampusLoop`, branch `main`, Node v24.17.0, Atlas `campusloop` DB, DNS workaround (`dns.setServers`) at top of `server/index.js` (keep).
- **Start of next session, in order:** greeting → `git status` + `git log --oneline -5`, commit this file → Section 7 checks (old OneDrive folder rename) → start both servers → Day 31 Step 1.

---

## 12. Quick Status Table

| Area | Status |
|---|---|
| Auth (register, login, JWT, Context, protected routes, real Profile) | Done (Days 17–23) |
| Listing model + create/list/details/edit/delete (owner-only) | Done (Days 24–27, 30) |
| Marketplace search/category/type/condition/price/sort/pagination | Done (Days 26, 30) |
| Cloudinary photo upload (signed) | Done (Day 28); no photo cleanup on delete |
| Saved listings, Dashboard stats, Home featured | Done (Day 29) |
| Edit listing UI | Done (Day 30), no photo editing |
| Resource requests / transactions | **Next — Day 31** |
| Lost & Found, Need Board backends | Not started (UI + dummy data only) |
| Messages / Socket.IO, notifications, LoopBack | Not started |
| SmartMatch, AI assistant, LoopTrust, LoopImpact | Not started |
| Admin, security hardening, testing, deployment | Not started |
| Tickets | CANCELLED |