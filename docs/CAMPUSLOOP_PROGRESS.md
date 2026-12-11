# CAMPUSLOOP — PROGRESS & SESSION HANDOFF

> Last updated: 11 December 2026 (end of Day 22; auth flow complete on backend + frontend; Day 23 = real Profile starts next)
> Companion docs: `CAMPUSLOOP_MASTER_HANDOFF.md` (history Day 1 → mid-Day 8), `PROJECT_CONTEXT.md`, PRD v3.0.
> Labels: **[VERIFIED]** = seen in pasted code/terminal output or confirmed by Anjali in chat. **[REPORTED]** = she said "done/passed" but no output/code was pasted. **[UNVERIFIED]** = instructed but never confirmed. **[OPEN]** = undecided.

---

## 1. Current Status

- **Project:** CampusLoop (MERN campus resource-sharing platform), Anjali's main resume project, built in mentor mode.
- **Phase:** Phase 1 (frontend, dummy data) finished Day 16. **Phase 2 (Backend & Auth): Days 17–22 done.**
- **Working now:** Express + MongoDB Atlas; Register, Login (JWT), `auth` + `requireRole` middleware; `GET` and `PUT /api/users/me`; frontend Axios helper with token interceptor; Register and Login pages; `AuthContext` (user, loading, login, logout, auto-login via `/users/me`); auth-aware Navbar; `ProtectedRoute`; redirect back after login.
- **Next:** **Day 23 — real Profile page + edit profile + Navbar name sync + cleanup** (Section 10).
- **Overall:** ~22 of ~55 planned days.
- **Tickets: CANCELLED.** Do not bring back.
- **Progress file in repo is STALE (Day 16).** Replace `docs/CAMPUSLOOP_PROGRESS.md` with this version and commit it first thing.

---

## 2. Codebase Verification History

- Earlier frontend files verified by paste (Days 11–21): `Home`, `Marketplace`, `ResourceDetails`, `Dashboard`, `NotFound`, `ListingCard`, `Button`, `CategoryCard`, `Navbar` (Day 16 version), `Login` (Day 20 version), `main.jsx` (before AuthProvider), `App.jsx` (before protection), `index.html`.
- **Known only from mentor-supplied code + her "done" (never pasted back):** `server/index.js`, `server/models/User.js`, `server/routes/auth.js`, `server/routes/users.js` (GET + PUT), `server/middleware/auth.js`, `client/src/api.js`, `Register.jsx`, `AuthContext.jsx`, `ProtectedRoute.jsx`, final `Navbar.jsx`, `Login.jsx` (after context edit), `App.jsx` (protected version).
- `server/package.json` (Day 17 state, pasted): express ^5.3.0, mongoose ^9.13.3, dotenv ^18.0.10, cors ^2.8.6, nodemon ^3.1.14 (dev), `"type": "module"`. Later added: `bcryptjs`, `jsonwebtoken` (versions not seen). Client added `axios`.
- Environment: Node v24.17.0, Windows, PowerShell, VS Code. Atlas: Cluster0 (M0, AWS Mumbai), database `campusloop`, Project "Project 0".

---

## 3. Everything Completed

### Days 1–16 (frontend, dummy data)
Theme/Context, landing, Marketplace (search, type + category filters, `?category=` preselect, Rent `₹N/day`), Dashboard, Resource Details, Create Listing, Lost & Found list + Report form (`/report-lost-found`), Need Board list + Post Need form (`/post-need`), Profile (dummy `currentUser`), Messages UI shell, dark-mode fixes, title/favicon. **These pages/forms still use dummy data in `src/data/*.js` and save nothing.**

### Day 17 — Backend start (`953f9f5`, verified)
- Project moved out of OneDrive to **`C:\Projects\Campus_Loop`** (robocopy, `node_modules` excluded). Old OneDrive copy still exists: do NOT open or delete yet.
- Junk root file removed in `58203c4`.
- `server/` next to `client/`; root `.gitignore` has `node_modules` and `.env` [VERIFIED].
- Express + `cors` + `express.json()` + `GET /api/health`.
- Atlas: user `campusloop_user`, Network Access `0.0.0.0/0` [REPORTED]. `server/.env` holds `PORT`, `MONGO_URI`, `JWT_SECRET` (never committed, never pasted in chat).
- **DNS workaround (keep):** `import dns from 'node:dns'` + `dns.setServers(['8.8.8.8','8.8.4.4'])` at top of `server/index.js` (fixed `querySrv ECONNREFUSED`, even on hotspot).
- Mongoose connects first, then `app.listen`.
- `User` model: name, email (unique, lowercase), passwordHash, college, location, role (student/admin, default student), timestamps.

### Day 18 — Register API (`ded32e0`, verified)
- `bcryptjs`; `POST /api/auth/register`: validation (name, email regex, password ≥ 8), duplicate → `409`, `bcrypt.hash(…,10)`, role never read from request, no `passwordHash` in response. Bug fixed: extra `)` in `User.js` line 24.
- Hash seen in Atlas (`$2a$10$…`) [REPORTED].

### Day 19 — Login + middleware (`6b62c43`, verified)
- `jsonwebtoken`; `POST /api/auth/login` (same `401` message for wrong email/password, token `{id, role}`, 7 days); `server/middleware/auth.js` (`auth`, `requireRole` — **unused so far**); `GET /api/users/me`. Tests passed [REPORTED].

### Day 20 — Frontend Register + Login (`9144aa7`, verified)
- `client/src/api.js` (axios instance, `VITE_API_URL` fallback `http://localhost:5000/api`), `Register.jsx` (`/register`), `Login.jsx` rewritten (own inputs, not shared `Input`/`Button`). Full chain confirmed in Atlas [REPORTED].

### Day 21 — AuthContext (`9c75c74`, verified)
- `api.js` request interceptor adds `Authorization: Bearer <token>` from `localStorage`.
- `client/src/context/AuthContext.jsx`: `AuthProvider` (`user`, `loading`, `login(token,user)`, `logout()`, on load calls `GET /users/me`, clears storage on `401`), `useAuth()`. `main.jsx` wraps `ThemeProvider > AuthProvider > BrowserRouter`.
- `Login.jsx` uses context `login()`. `Navbar.jsx`: Log in/Register when logged out, name + Log out when logged in (desktop + mobile), hides during `loading`.
- localStorage keys: `token`, `user`. All Day 21 tests passed [REPORTED] (refresh keeps login, bad token logs out).

### Day 22 — Protected routes + profile update API (`b2b5bbe`, verified)
- `client/src/components/ProtectedRoute.jsx` (shows "Loading..." while `loading`, else `<Navigate to="/login" state={{from: location}} replace />`).
- `App.jsx`: **protected:** `/dashboard`, `/create-listing`, `/report-lost-found`, `/post-need`, `/messages`, `/profile`. **Public:** `/`, `/marketplace`, `/marketplace/:id`, `/lost-found`, `/need-board`, `/login`, `/register`. Import renamed to `Dashboard`.
- `Login.jsx` redirects to `location.state?.from?.pathname || '/dashboard'` with `replace`.
- `server/routes/users.js`: `PUT /api/users/me` updates only `name`, `college`, `location` (trimmed; empty name → `400`); `email`, `role`, `passwordHash` ignored; user id always from `req.user.id`; `findByIdAndUpdate(..., {new:true, runValidators:true}).select('-passwordHash')`.
- Tests passed [REPORTED]: redirect when logged out, redirect back after login, F5 keeps login, `role` can't be changed via PUT.

---

## 4. Files Created / Modified / Deleted (Days 17–22)

**Created:** `server/index.js`, `server/package.json`, `server/package-lock.json`, `server/models/User.js`, `server/routes/auth.js`, `server/routes/users.js`, `server/middleware/auth.js`, `server/.env` (git-ignored), `client/src/api.js`, `client/src/pages/Register.jsx`, `client/src/context/AuthContext.jsx`, `client/src/components/ProtectedRoute.jsx`.
**Modified:** `client/src/pages/Login.jsx`, `client/src/App.jsx`, `client/src/main.jsx`, `client/src/components/Navbar.jsx`, `client/package.json` + lock (axios), `docs/CAMPUSLOOP_PROGRESS.md` (this file, not yet committed).
**Deleted:** stray junk file at repo root (`58203c4`).
**Unclear [UNVERIFIED]:** earlier (old OneDrive folder) status showed root `CampusLoop_Full_Source.txt` and `README.md` deleted and `docs/CampusLoop_Full_Source.txt`, `docs/README.md` untracked. Check whether a root `README.md` exists.

---

## 5. Concepts Learned

Earlier (Days 1–16): React state/forms/routing/filters/context, query strings, lookup objects, honest UI, dark-mode pattern.

Days 17–22 (introduced with provided code; not yet mastered):
- Server/port/route/request/response, Express middleware (`cors`, `express.json`), REST, status codes 201/400/401/403/404/409/500.
- `.env`/`dotenv`, `.gitignore`, never commit or paste secrets; nodemon doesn't reload `.env` changes.
- MongoDB documents/collections, Atlas setup, Mongoose schema vs model, `unique`, `enum`, `timestamps`; connect to DB before `listen`.
- DNS/SRV error vs auth error (read the real error text).
- Hashing vs encryption, bcrypt rounds, `bcrypt.compare`; backend validation duplicates frontend; never return `passwordHash`; never trust `role` from the client; same message for wrong email/password.
- JWT (payload, secret, expiry), `Bearer` header, `auth` and role middleware, `401` vs `403`.
- ES modules on Node (`"type": "module"`, `.js` in imports); reading stack traces (cause is at the top).
- PowerShell `Invoke-RestMethod`; `$token` variable lives per terminal.
- Axios instance, interceptor, `async/await`, `try/catch/finally`, `err.response?.data?.message`, `loading` state, `localStorage` (+ `JSON.stringify`).
- React Context for auth, auto-login by calling `/users/me`, `ProtectedRoute`, `Navigate`, `useLocation`, `state.from` redirect-back, why `loading` check is needed, frontend guard is UX only (server middleware is the real protection).
- Whitelist updates (only allowed fields), use `req.user.id` not an id from the client.
- Git: harmless `.git/objects` deletion prompts (`n`; fix `git config gc.auto 0`), LF/CRLF warning, "nothing to commit" after repeated commit means it already existed, check prompt path (`C:\Projects`, not OneDrive).

---

## 6. Interview Question Bank (answers deferred by choice)

**Anjali's decision (21 Nov 2026):** answers ALL interview questions together **at the end of the project** (mock interview ~Day 55). Don't pressure her; keep adding.

Answered and graded so far: shared `listings` array; `.filter()`; `&&` + brackets; empty-state UX; `e.target.value`; `.toLowerCase()`; `||` short-circuit; `slice`; `StatCard`; `useParams` is string; no fake entries; `<Link>` vs `<a>`; route without `:id`; `...form` removed (half right); category dropdown; price as string; `Number()`; `key={report.id}`.

**Pending (revisit at end):**
- Days 8–16: earlier lists (theme hero image, derived state, option `value`, `.filter()` mutation, named vs default imports, `:id`/`useParams`/`.find()`, Day 12 form questions, Day 13 tabs/search/`statusStyles[...]`, Day 14 `name` attribute/`preventDefault`/`setErrors`, Day 15 optional budget, Day 16 `searchParams.get`/`encodeURIComponent`/`if-else` order/`dark:` pairs).
- **Day 17:** `.env`/`node_modules` in `.gitignore`; connect DB before `listen`; `cors`, `express.json()`; schema vs model; `unique` email; `passwordHash`.
- **Day 18:** why hash; salt/10 rounds; backend validation; 201/400/409; `role` not from body; no `passwordHash` in response.
- **Day 19:** one message for wrong email/password; what is JWT and `JWT_SECRET`; `bcrypt.compare`; `401` vs `403`; middleware; server-side role check.
- **Day 20:** Axios + single `baseURL`; `finally`; `err.response?.data?.message`; `localStorage` and XSS risk; `loading` prevents double submit.
- **Day 21:** Context vs `localStorage`; why `/users/me` on refresh; interceptor; logout clears state AND storage; `loading` in Navbar.
- **Day 22:** `loading` check in `ProtectedRoute`; frontend guard vs backend middleware; why `PUT /me` ignores `role`/`email`; `req.user.id` vs URL id.
- Resume talking points: full-stack auth (bcrypt + JWT + middleware + Context + protected routes), secrets management, server-side validation/authorization, REST status codes, honest UI.

---

## 7. Bugs, Errors, Unfinished

**Resolved this stretch:** DNS/SRV failure; `User.js` extra `)`; `rs`/crash confusion (Ctrl+C then `npm run dev`; restart after `.env` edits); `/register` 404 (missing route); opened wrong (OneDrive) folder; `.git/objects` deletion prompts.

**Unverified — check at next session start:**
1. Did she run `git config gc.auto 0` / `gc.autodetach false`? (prompts seemed to stop).
2. `Home.jsx`: stray `import { isDraft } from '@reduxjs/toolkit'` and `console.log(isDark)` removed? `client/package.json` must not list `@reduxjs/toolkit`.
3. `listings.js` leftover `export default`? Dead `client/src/App.css`? Any page still showing "Landing page yahan banega."?
4. PowerShell `400` (short password) and `409` tests for register never explicitly reported (UI duplicate test passed).
5. Root `README.md` location (Section 4).
6. Day 22 PowerShell PUT test and all UI tests are "tests completed" only, no output pasted.
7. Path case `Campus_Loop` vs `Campus_loop` (harmless).

**Still dummy/UI-only:** listings, lost & found, needs (all `src/data/*.js`); Create Listing, Report, Post Need forms only validate and `console.log`; **Profile still shows dummy `currentUser`** (not the logged-in user) with no edit form; Dashboard stats come from dummy listings; Messages is a shell; no Notifications page; `SaveButton` local only; Home `SearchBar`/`ActionCard`s do nothing; `requireRole` unused; login/register have no "forgot password", no email verification.

**Security notes:** JWT in `localStorage` is readable by XSS (mention in interviews; httpOnly cookie is the alternative). Still to do: rate limiting, helmet, input sanitising (Day 51), tighten Atlas `0.0.0.0/0` at deploy, delete test users before deploy (`test@example.com` + at least one Register-page user). Rotate `JWT_SECRET`/`MONGO_URI` if ever exposed. `/users/me` returns `_id` while login returns `id` (inconsistent; only `name` is used so far).

**Open decisions:** hero card vs edge-to-edge; Layout `py-8` vs `py-4`; when to delete old OneDrive copy; delete or reuse `Input.jsx` (unused by Login now).

---

## 8. Exact Stopping Point

- Day 22 finished, committed and pushed (`b2b5bbe`), tree clean. Last request: "progress update."
- Not started: real Profile page, edit-profile form, Navbar name sync, any listing API.
- Run: backend `cd C:\Projects\Campus_Loop\server` → `npm run dev` (5000); frontend `cd C:\Projects\Campus_Loop\client` → `npm run dev` (5173).
- Demo login: `test@example.com` / `test12345` (Day 18 test user; name may be "Test User Updated" after the PUT test).

---

## 9. Roadmap Status, Decisions & Git

**Decisions this stretch:** tickets cancelled; project outside OneDrive; monorepo; ES modules; `bcryptjs`; token in `localStorage` for now; `role` never from clients; browsing pages public, creating/personal pages protected; teaching style = concept + complete code + test checklist (she asks "code do").

**Roadmap (flexible, ~2 hrs/day):**
- **Phase 2 (17–23):** 17–22 done; **23** real Profile + edit + cleanup.
- **Phase 3 Marketplace backend (24–30):** Listing schema (Sell/Rent/Lend/Giveaway), create/list/details/edit/delete (owner only), filters + pagination, Cloudinary images (~Day 28), saved listings, Dashboard stats from real data, price/condition/sort.
- **Phase 4 (31–37):** requests (Pending/Approved/Rejected/Cancelled), Lost & Found backend + claims + handover, Need Board backend, buffer.
- **Phase 5 (38–43):** Socket.IO chat, unread, notifications, LoopBack.
- **Phase 6 (44–48):** SmartMatch (rule-based, real listings only), AI Listing Assistant (user approves), LoopTrust, LoopImpact.
- **Phase 7 (49–55):** Admin (`requireRole('admin')`), security sweep, testing, deployment (Render/Railway + Vercel/Netlify), README/resume, mock interview.
- Accounts: Atlas done; Cloudinary ~Day 28; AI key ~Day 45; hosting ~Day 53. Out of scope: payments, mobile app, forums.

**Git [VERIFIED by her terminal output]:** branch `main`, up to date with `origin/main`, tree clean. Commits (newest first):
- `b2b5bbe` Day 22: protected routes, redirect after login, PUT /api/users/me
- `9c75c74` Day 21: AuthContext, auth-aware Navbar, auto-login
- `9144aa7` Day 20: Axios setup, Register and Login pages connected to API
- `6b62c43` Day 19: login API with JWT, auth and role middleware, /api/users/me
- `ded32e0` Day 18: register API with bcrypt hashing and validation
- `953f9f5` Day 17: Express server, MongoDB Atlas connection, User model
- `58203c4` Update progress handoff after Day 16, remove stray file
- `ac9a761` Day 16 polish (earlier: `4a2e51d`, `4a899a0`, `e186c0c`, `f2ab07c`, `a3a0a1b`)
- The "Update progress handoff after Day 20" commit **never happened**; this file is uncommitted. Suggested message: `Update progress handoff after Day 22`.
- Habit: one commit per day. Never suggest destructive commands. Before each commit run `git status` and confirm `.env` and `node_modules` are NOT listed.

---

## 10. NEXT TASK — Day 23: real Profile page + edit profile + cleanup

**Before coding:** (1) open VS Code on `C:\Projects\Campus_Loop` only; (2) replace and commit this progress file; (3) start both servers; (4) Section 7 quick checks (Home cleanup, gc config).

**Steps (complete code, one file at a time; ask her to paste current `Profile.jsx` is NOT needed, last known version is the Day 16 dummy one, but confirm):**
1. **Context helper:** add `updateUser(newUser)` to `AuthContext` (sets state + `localStorage 'user'`) and expose it, so Navbar name updates after editing.
2. **`Profile.jsx`:** read `user` from `useAuth()` (remove dummy `currentUser` import; `data/user.js` can then be deleted); show avatar initial, name, email, college, location; keep honest empty boxes (My listings, Borrowing history). Add an **Edit profile** form (name, college, location; email read-only) using `api.put('/users/me', form)`, frontend validation (name required), `loading`, success and server-error messages; call `updateUser(res.data.user)`.
3. **Test:** edit name → Profile and Navbar update without refresh; refresh keeps new name; empty name shows error (and server `400` path via PowerShell); email field not editable; light + dark, mobile, console clean; check Atlas document updated.
4. **Cleanup (Section 7 items):** `Home.jsx` stray import + `console.log`, delete `App.css` if unused, delete `data/user.js`, placeholder text check, optional `/users/me` `_id` vs `id` consistency note.
5. Commit: `Day 23: real Profile page with edit profile`; verify with `git status` + `git log --oneline -3`.

Then **Day 24: Phase 3 starts, Listing schema + model** (fields from PRD: title, description, category, type Sell/Rent/Lend/Giveaway, price, condition, location, images, owner = user ref, status, timestamps; rules: Rent needs a return/rate rule, Lend/Giveaway price 0).

Add Day 23 interview questions: why `updateUser` in context, why email not editable, why whitelist fields in PUT, why optimistic vs server-confirmed update.

---

## 11. Instructions for the Next Chat

- **Language/tone:** Hinglish (Roman script), friendly mentor, "bhai" fine. Beginner learning MERN. She sometimes swears when frustrated (e.g. git prompts): stay calm, explain, fix; don't mirror or over-apologise. Short replies like "done"/"tests completed" are common: ask for outputs when they matter.
- **Teaching style:** one small step at a time; short concept → **complete code** (she usually says "code do") → "what's new" → exact test checklist → one "chhota sawaal" (answers deferred). For files not seen, ask her to paste (one per code block) or give targeted edits; never invent whole existing files. Always name the file and path.
- **Verify, don't assume:** ask for `git status` + `git log --oneline -3` after commits; don't claim success without it. Watch typos, wrong-folder mistakes (prompt must be `C:\Projects\Campus_Loop`).
- **Security habits:** never paste `.env` values, connection strings, passwords, `JWT_SECRET`; check `git status` for `.env`/`node_modules` before committing; backend repeats all frontend validation; authorization always server-side using `req.user.id`.
- **Do not repeat completed work** (Section 3). **No tickets.**
- **Preserve decisions:** React + Vite (JS), Tailwind v4 (`@theme` tokens brand-50/100/500/600/700, night, night-card; `font-heading`), class-based dark mode (light classes + `dark:`), Layout + `Outlet`, dummy data in `src/data/*.js` (named exports) until each module gets its API, 7 PRD categories, honest copy (no fake counts/ratings/trust scores/impact numbers/chats; forms say "demo only" until saving works), Lost & Found separate from Marketplace, no sensitive info in public Found reports, SmartMatch/AI never invent listings, AI content needs user approval.
- **Environment:** Windows, PowerShell, VS Code, `C:\Projects\Campus_Loop` (`client/` 5173, `server/` 5000), repo `anjaligupta061/CampusLoop`, branch `main`, Node v24.17.0, Atlas `campusloop` DB.
- **Start of next session, in order:** greeting → `git status` + `git log --oneline -5`, commit this file → Section 7 checks → start both servers → Day 23 Step 1.

---

## 12. Quick Status Table

| Area | Status |
|---|---|
| Frontend pages (Home, Marketplace, Details, Dashboard, Create Listing, Lost & Found, Report, Need Board, Post Need, Profile, Messages) | Done with dummy data; forms save nothing |
| Express server, Atlas, `/api/health`, DNS workaround | Done (Day 17) |
| User model, Register, Login (JWT), `auth` middleware, `GET/PUT /api/users/me` | Done (Days 17–22); `requireRole` unused |
| Axios helper + interceptor, Register/Login pages | Done (Days 20–21) |
| AuthContext, auth-aware Navbar, auto-login | Done (Day 21) |
| Protected routes + redirect back | Done (Day 22) |
| Profile with real user + edit | **Next — Day 23** (page still dummy) |
| Listing/Lost & Found/Need/Requests backend | Not started |
| Socket.IO chat, notifications, LoopBack | Not started |
| SmartMatch, AI assistant, LoopTrust, LoopImpact | Not started |
| Admin, security hardening, testing, deployment | Not started |
| Tickets | CANCELLED |