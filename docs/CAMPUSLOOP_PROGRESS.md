# CAMPUSLOOP — PROGRESS & SESSION HANDOFF

> Last updated: 10 December 2026 (end of Day 20; backend + auth API working; Day 21 = AuthContext starts tomorrow)
> Companion docs: `CAMPUSLOOP_MASTER_HANDOFF.md` (history Day 1 → mid-Day 8), `PROJECT_CONTEXT.md`, PRD v3.0.
> Labels: **[VERIFIED]** = seen in pasted code/terminal output or confirmed by Anjali in chat. **[REPORTED]** = she said "done/passed" but no output/code was pasted. **[UNVERIFIED]** = instructed but never confirmed. **[OPEN]** = undecided.

---

## 1. Current Status

- **Project:** CampusLoop (MERN campus resource-sharing platform), Anjali's main resume project, built in mentor mode.
- **Phase:** Phase 1 (frontend with dummy data) finished on Day 16. **Phase 2 (Backend & Auth) in progress: Days 17–20 done.**
- **Working now:** Express server + MongoDB Atlas, Register API, Login API (JWT), `auth` + `requireRole` middleware, `GET /api/users/me`, frontend Axios helper, Register page and Login page connected to the real API. Full chain React → Axios → Express → bcrypt → Atlas confirmed by her.
- **Next:** **Day 21 — `AuthContext`, Navbar Login/Register/Logout, auto-login on refresh** (see Section 10).
- **Overall:** ~20 of ~55 planned days.
- **Tickets feature: CANCELLED** (7 Dec 2026). Do not bring it back.
- **This file was stale at Day 16 until now.** Replace `docs/CAMPUSLOOP_PROGRESS.md` with this version and commit it.

---

## 2. Codebase Verification History

- Verified earlier: Theme Context, React 19, Vite 8, react-router-dom 7, Tailwind 4 (`@tailwindcss/vite`), lucide-react; many frontend files pasted in Days 11–16.
- **Backend files known only from code the mentor supplied + her "done"** (never pasted back): `server/index.js` (current version), `server/models/User.js` (only the broken version appeared in an error), `server/routes/auth.js`, `server/routes/users.js`, `server/middleware/auth.js`, `client/src/api.js`, `client/src/pages/Register.jsx`, final `App.jsx`. Her `server/package.json` (Day 17 state) WAS pasted: express ^5.3.0, mongoose ^9.13.3, dotenv ^18.0.10, cors ^2.8.6, nodemon ^3.1.14 (dev), `"type": "module"`.
- Pasted this stretch [VERIFIED]: `Login.jsx` (original UI-only version, now replaced), `index.html`, `Home.jsx`, `CategoryCard.jsx`, `Navbar.jsx`, `ListingCard.jsx`, `Button.jsx`, `NotFound.jsx`, `Marketplace.jsx`, `ResourceDetails.jsx`, `Dashboard.jsx`, `App.jsx` (before Register route), Atlas screenshot (Cluster0, FREE, AWS Mumbai ap-south-1, MongoDB 8.0.39, Project "Project 0", Org "Anjali's Org").
- Environment: Node v24.17.0, Windows, PowerShell, VS Code.

---

## 3. Everything Completed

### Days 1–16 (frontend, dummy data; unchanged, see earlier history)
Theme/Context, landing, Marketplace (search, type + category filters, `?category=` preselect, Rent `₹N/day`), Dashboard, Resource Details, Create Listing, Lost & Found list + Report form (`/report-lost-found`), Need Board list + Post Need form (`/post-need`), Profile (dummy `currentUser` + honest empty boxes), Messages UI shell, dark-mode fixes, `index.html` title/favicon, `Dashboard` naming fix. **All these forms/pages still use dummy data and save nothing.**
Day 17 start: she personally confirmed the pending checks: category card preselect, tab title/logo, "+ Create Listing" and "+ Report Item" buttons work [REPORTED].

### Day 17 — Backend start (commit `953f9f5`, verified)
- **Project moved out of OneDrive** to `C:\Projects\Campus_Loop` (robocopy, excluding `node_modules`). New folder is the only one to use. The old `C:\Users\ASUS\OneDrive\Desktop\Campus_Loop` still exists (do NOT open it, do NOT delete yet; delete only after the new one has been stable for days). She once opened the old folder by mistake and the server code looked "missing"; it was copied over with robocopy.
- Stray junk file (`s handoff after Day 12•`) removed in commit `58203c4` ("Update progress handoff after Day 16, remove stray file").
- `server/` created next to `client/` (monorepo). Root `.gitignore` contains `node_modules` and `.env` [VERIFIED by `type .gitignore`].
- Express server with `cors`, `express.json()`, `GET /api/health` → `{status:'ok'}`.
- **MongoDB Atlas:** existing account; Cluster0 (M0 free, AWS Mumbai); database user `campusloop_user`; Network Access `0.0.0.0/0` [REPORTED]; database name `campusloop` in the connection string. `server/.env` holds `PORT`, `MONGO_URI`, later `JWT_SECRET` (never committed, never pasted in chat).
- **DNS problem:** `querySrv ECONNREFUSED _mongodb._tcp.cluster0...` even on mobile hotspot. Fixed with `import dns from 'node:dns'` + `dns.setServers(['8.8.8.8','8.8.4.4'])` at the top of `server/index.js`. **Keep these lines** (laptop DNS workaround; can be reviewed at deployment).
- `index.js` connects Mongoose first, then `app.listen` (logs "MongoDB connected", "Server running on http://localhost:5000").
- `server/models/User.js`: fields `name` (required, trim), `email` (required, unique, lowercase, trim), `passwordHash` (required), `college`, `location` (default ''), `role` (enum student/admin, default student), `timestamps: true`.

### Day 18 — Register API (commit `ded32e0`, verified)
- `bcryptjs` installed (pure JS, avoids Windows build errors). `server/routes/auth.js`: `POST /api/auth/register` with validation (name required, email regex, password ≥ 8), duplicate email → `409`, `bcrypt.hash(password, 10)`, `role` never taken from the request (always `student`), response excludes `passwordHash`, generic `500` message on error. Mounted via `app.use('/api/auth', authRoutes)`.
- Bug: `server/models/User.js` had an extra `)` at line 24 (`SyntaxError: Unexpected token ')'`), only surfaced when `auth.js` first imported it. Fixed by replacing the file.
- Verified by her: user saved in Atlas with `passwordHash` like `$2a$10$...` [VERIFIED by her statement]. The PowerShell `409` (duplicate) and `400` (short password) tests were not confirmed in PowerShell, but the duplicate case was later confirmed through the Register page (Day 20).

### Day 19 — Login API + middleware (commit `6b62c43`, verified)
- `jsonwebtoken` installed; `JWT_SECRET` generated with `crypto.randomBytes` and put in `server/.env`.
- `POST /api/auth/login`: validates fields, finds user by lowercase email, `bcrypt.compare`, same message `401 "Invalid email or password"` for wrong email or wrong password, `jwt.sign({ id, role }, JWT_SECRET, { expiresIn: '7d' })`, returns `token` + safe `user`.
- `server/middleware/auth.js`: `auth` (reads `Authorization: Bearer <token>`, verifies, sets `req.user = { id, role }`, else `401`) and `requireRole(role)` (`403` if role mismatch). **`requireRole` is not used on any route yet** (Admin phase).
- `server/routes/users.js`: `GET /api/users/me` (protected, `.select('-passwordHash')`), mounted at `/api/users`.
- She reported: login tests passed (correct login, wrong password/email → `401`); `/me` works with token, `401` without/with bad token ("sab chal raha hai") [REPORTED].

### Day 20 — Frontend Register + Login (commit `9144aa7`, verified)
- `axios` installed in `client/`; `client/src/api.js`: `axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' })`.
- `client/src/pages/Register.jsx` at `/register` (route added in `App.jsx`): object-state form (name, email, password, college, location), frontend validation, `api.post('/auth/register', form)`, `loading` state, `err.response?.data?.message` shown as red text, redirect to `/login` on success, link to login. **First attempt showed the 404 page because the `/register` route was missing in `App.jsx`; fixed.**
- `client/src/pages/Login.jsx` fully rewritten (old UI-only version used shared `Input`/`Button`, which are now **unused by Login**; `Input.jsx` may be unused anywhere): `api.post('/auth/login', form)`, saves `localStorage` keys **`token`** and **`user`** (`JSON.stringify`), redirects to `/dashboard`, shows backend error text, link to Register.
- She reported: 4 Register tests passed (validation, redirect, duplicate email message, user visible in Atlas) and Login tests passed [REPORTED]. She located users in Atlas: Database → Clusters → Cluster0 → Browse Collections → `campusloop` → `users`.
- Two dummy test accounts exist in Atlas (`test@example.com` / `test12345` from Day 18, plus at least one created via the Register page). **Delete test users before any deployment.**

---

## 4. Files Created / Modified / Deleted (Days 17–20)

**Created:** `server/index.js`, `server/package.json`, `server/package-lock.json`, `server/models/User.js`, `server/routes/auth.js`, `server/routes/users.js`, `server/middleware/auth.js`, `server/.env` (git-ignored, local only), `client/src/api.js`, `client/src/pages/Register.jsx`.
**Modified:** `client/src/pages/Login.jsx` (rewritten), `client/src/App.jsx` (`/register` route + import), `client/package.json` + `package-lock.json` (axios), `docs/CAMPUSLOOP_PROGRESS.md` (this file, not committed yet).
**Deleted:** stray junk file at repo root (commit `58203c4`).
**Unclear [UNVERIFIED]:** in the old OneDrive folder, `git status` once showed root `CampusLoop_Full_Source.txt` and `README.md` as deleted and `docs/CampusLoop_Full_Source.txt`, `docs/README.md` as untracked (files apparently moved into `docs/`). In the new folder the status was clean, so check whether a root `README.md` exists and where these files live.

---

## 5. Concepts Learned

Earlier (Days 1–16): see earlier history (React state/forms/routing/filters/context, query strings, lookup objects, honest UI, etc.).

Days 17–20 (backend; she mostly pasted provided code, so treat these as introduced, not mastered):
- Frontend vs server, port, route, request/response, Express, middleware (`cors`, `express.json`), `GET /api/health`.
- `.env`, `dotenv`, never committing secrets (`.gitignore`), never pasting connection strings/secrets in chat. `.env` is a file, not a folder; `nodemon` does not auto-restart on `.env` changes (restart manually).
- MongoDB documents/collections, Atlas cluster, database user, network access, connection string, Mongoose schema vs model, `unique`, `enum`, `timestamps`.
- Connect to DB before `listen`.
- DNS/SRV connection issue and workaround; reading the real error text (`querySrv ECONNREFUSED` ≠ wrong password).
- Hashing vs encryption, bcrypt salt rounds, `bcrypt.compare`; backend validation even when frontend validates; HTTP status codes 201/400/401/403/404/409/500; never return `passwordHash`; never trust `role` from the request; same error message for wrong email/password.
- JWT (payload `id`+`role`, signed with `JWT_SECRET`, expiry), `Authorization: Bearer` header, `auth` middleware, role middleware, `401` vs `403`.
- ES modules in Node (`"type": "module"`, `.js` extension required in imports).
- Reading a Node stack trace (the cause is the first lines, not `ModuleLoader`).
- PowerShell `Invoke-RestMethod` for API testing; variables (`$token`) live only in that terminal.
- Axios, shared `api` instance, `async/await`, `try/catch/finally`, `err.response?.data?.message`, `loading` state, `localStorage` (token + `JSON.stringify` for objects).
- Git: harmless `.git/objects` "Deletion ... failed (y/n)" prompt (answer `n`, fix `git config gc.auto 0` / Defender exclusion); LF/CRLF warning harmless; "nothing to commit" on a repeated commit command means the commit already existed; always check the prompt path (OneDrive vs `C:\Projects`).

---

## 6. Interview Question Bank (answers deferred by choice)

**Anjali's decision (21 Nov 2026):** she answers ALL interview questions together **at the end of the project**. Don't pressure her; keep adding; run a mock interview at the end (Day ~55) with model answers.

Answered and graded so far (cumulative): shared `listings` array; `.filter()`; `&&` + brackets; empty-state UX; `e.target.value`; `.toLowerCase()`; `||` short-circuit; `slice(0,2)`; `StatCard` with data; `useParams` is a string; no fake entries; `<Link>` vs `<a>`; route without `:id`; `...form` removed (half right); category dropdown; price as string; `Number()`; `key={report.id}` (correct).

**Pending (revisit at the end):**
- Days 8–16: earlier lists (hero theme image, `slice`, `lg:`/`key`; derived state, option `value`, `.filter()` mutation; named vs default imports, `StatCard`, `links` array; `:id`/`useParams`/`.find()`/`Number(id)`/early return/`priceText`; Day 12 form questions; Day 13 tabs/search/`statusStyles[...]`/empty state; Day 14 `name` attribute, `status` added by code, `preventDefault`, `setErrors({...errors,[name]:''})`, `Object.keys(...).length === 0`; Day 15 optional budget `!== ''`, budget `0` → "Budget not set"; Day 16 object vs array, array + `.map`, `searchParams.get('category') || 'All'`, `encodeURIComponent`, `if/else if` order, `dark:` needs light counterparts, favicon in `public/`).
- **Day 17:** Why `.env` and `node_modules` in `.gitignore`? Why connect to DB before `listen`? What are `cors` and `express.json()`? Schema vs model? Why `unique: true` on email? Why `passwordHash` not `password`?
- **Day 18:** Why hash passwords? What is a salt/`10` rounds? Why backend validation when frontend validates? Meaning of 201/400/409? Why is `role` not read from the body? Why not return `passwordHash`?
- **Day 19:** Why one message for wrong email and wrong password? What is a JWT, what does `JWT_SECRET` do? How does `bcrypt.compare` work? `401` vs `403`? What is middleware, what does `auth` check? Why check roles on the server?
- **Day 20:** Why Axios and a single `baseURL`? What does `finally` do? What does `err.response?.data?.message` do? Why `localStorage`, and the XSS risk? How does the `loading` state stop double submit?
- Resume talking points: full-stack auth flow (bcrypt + JWT + middleware), secrets management, backend validation, REST status codes, honest UI, query-string filters, reusable components, controlled forms.

---

## 7. Bugs, Errors, Unfinished

**Bugs this stretch (all resolved):** DNS/SRV connection failure (workaround in `index.js`); `User.js` extra `)`; `rs` confusion after a crash (restart with Ctrl+C + `npm run dev`; `.env` changes need restart); `/register` 404 (missing route); wrong folder opened (OneDrive copy) leading to "server missing"; `git commit` prompts from `.git/objects` deletion.

**Unverified / to check at next session start:**
1. Whether `git config gc.auto 0` (and `gc.autodetach false`) was actually run, and whether the deletion prompts are gone.
2. Whether `C:\Projects` is excluded from Windows Defender (optional).
3. `Home.jsx`: stray `import { isDraft } from '@reduxjs/toolkit'` and `console.log(isDark)` removed? `client/package.json` should not contain `@reduxjs/toolkit`.
4. `listings.js` leftover `export default`? Dead `client/src/App.css`? Any page still showing "Landing page yahan banega."?
5. `Marketplace.jsx` `useSearchParams` typo (`useSe`) was reported working by her at Step 0C of Day 17.
6. PowerShell tests for register `400` and `409` never explicitly reported (UI duplicate test passed).
7. Root `README.md` / `docs/` file locations (Section 4).
8. Case in path: prompts show both `Campus_Loop` and `Campus_loop` (Windows case-insensitive, harmless).

**Still dummy/UI-only (don't treat as complete):** all listing/lost-found/need data in `src/data/*.js`; Create Listing, Report, Post Need forms only validate + `console.log`; Profile and Dashboard show dummy data, not the logged-in user; Messages is a shell; no Notifications page; `SaveButton` is local state; Home `SearchBar`/`ActionCard`s do nothing; **no Navbar Login/Register/Logout links yet; no AuthContext; no protected routes** (all pages publicly reachable); `/api/users/me` exists but the frontend never calls it; `requireRole` unused; the server's `res.json` calls don't use the shared `api` token header yet (Axios has no interceptor attaching the token).

**Security notes:** JWT stored in `localStorage` is readable by XSS (acceptable for this project, mention in interviews; httpOnly cookies are the alternative). Rate limiting, helmet, input sanitising still to do (Day 51). Network Access `0.0.0.0/0` must be tightened at deployment. `JWT_SECRET` and `MONGO_URI` live only in `server/.env`; if either was ever shown in chat, rotate it.

**Open decisions:** hero card vs edge-to-edge; Layout `py-8` vs `py-4`; when to delete the old OneDrive project copy; whether `Input.jsx` should be deleted or reused.

---

## 8. Exact Stopping Point

- Day 20 finished, committed and pushed (`9144aa7`), working tree clean at that moment.
- Next thing asked: "progress update kardo, Day 21 kal start karenge."
- Not started: `AuthContext`, Navbar auth links/logout, auto-login, token interceptor, protected routes.
- Servers: backend `cd C:\Projects\Campus_Loop\server` then `npm run dev` (port 5000); frontend `cd C:\Projects\Campus_Loop\client` then `npm run dev` (port 5173).

---

## 9. Roadmap Status, Decisions & Git

**Decisions in this stretch:** tickets cancelled; project lives in `C:\Projects\Campus_Loop` (outside OneDrive); monorepo `client/` + `server/`; ES modules on the server; `bcryptjs` instead of `bcrypt`; token stored in `localStorage` for now; `role` never accepted from clients; teaching style = concept + complete code + test checklist (she asks "code do"; keep explaining concepts and give a small optional question).

**Roadmap (flexible, ~2 hrs/day; proposal given 9 Dec 2026):**
- **Phase 2 (17–23):** 17–20 done. **21** `AuthContext` + Navbar Login/Logout + auto-login; **22** protected routes + Profile API (`PUT /api/users/me`; `GET` already done); **23** Profile page with real data, edit profile, buffer/cleanup.
- **Phase 3 Marketplace backend (24–30):** Listing schema (4 types), create/list/details/edit/delete (owner only), filters + pagination, Cloudinary image upload (Day 28), saved listings, Dashboard stats from real data, price/condition/sort.
- **Phase 4 (31–37):** requests (Pending/Approved/Rejected/Cancelled), Lost & Found backend + claims + handover, Need Board backend, buffer.
- **Phase 5 (38–43):** Socket.IO chat, conversations/unread, notifications, LoopBack (due dates, returns, overdue).
- **Phase 6 (44–48):** SmartMatch (rule-based, real listings only), AI Listing Assistant (user approves), LoopTrust, LoopImpact, buffer.
- **Phase 7 (49–55):** Admin + moderation (`requireRole('admin')`), security sweep (rate limiting, helmet), testing, deployment (Render/Railway + Vercel/Netlify), README/screenshots/resume, mock interview.
- Accounts: MongoDB Atlas done; Cloudinary (~Day 28); AI API key (~Day 45); hosting (~Day 53). Out of scope: payment gateway, mobile app, forums.

**Git [VERIFIED by her terminal output]:** branch `main`, up to date with `origin/main`, tree clean after the last push. Commits (newest first):
- `9144aa7` Day 20: Axios setup, Register and Login pages connected to API
- `6b62c43` Day 19: login API with JWT, auth and role middleware, /api/users/me
- `ded32e0` Day 18: register API with bcrypt hashing and validation
- `953f9f5` Day 17: Express server, MongoDB Atlas connection, User model
- `58203c4` Update progress handoff after Day 16, remove stray file
- `ac9a761` Day 16: dark-mode fixes, category preselect, rent price label, Messages shell, page title
- (earlier) `4a2e51d` Day 16 Profile, `4a899a0` Day 15, `e186c0c` Day 14, `f2ab07c` Day 13, `a3a0a1b` progress after Day 12
- This progress file update is **not committed yet** (suggested message: `Update progress handoff after Day 20`).
- Habit: one commit per day. Never suggest destructive commands (`reset --hard`, `clean -fd`, `--force`). Before every commit run `git status` and confirm `.env` and `node_modules` are NOT listed.

---

## 10. NEXT TASK — Day 21: AuthContext + Navbar auth + auto-login

**Before coding:**
1. Open VS Code on `C:\Projects\Campus_Loop` only. Run `git status` and `git log --oneline -5`. Commit this progress file.
2. Quick checks from Section 7 (gc settings, Home cleanup).
3. Start backend (`server`: `npm run dev`) and frontend (`client`: `npm run dev`).

**Steps (give complete code, one file at a time; ask her to paste `Navbar.jsx` and `App.jsx` current versions before editing):**
1. **Attach token automatically:** in `client/src/api.js` add an Axios request interceptor that reads `localStorage.getItem('token')` and sets `Authorization: Bearer <token>`.
2. **`client/src/context/AuthContext.jsx`** (existing pattern: `ThemeContext` in `src/context/`): state `user`, `loading`; `login(token, user)` (saves to localStorage + sets state), `logout()` (clears both); on first load, if a token exists call `GET /users/me`; on success set `user`, on `401` clear storage; expose via a provider and a `useAuth` hook. Wrap the app with `AuthProvider` in `main.jsx` (ask her to paste it).
3. **Update `Login.jsx`** to call `login()` from context instead of writing `localStorage` directly.
4. **Navbar:** logged out → "Log in" / "Register" links; logged in → user's name + "Log out" button (desktop and mobile menu), dark-mode classes included. Logout navigates to `/login`.
5. **Test:** login shows name in Navbar; refresh keeps login; Logout clears `token`/`user` in Application → Local Storage; bad/expired token auto-logs out; light + dark, mobile, console clean.
6. Commit (`Day 21: AuthContext, auth-aware Navbar, auto-login`), verify with `git status` + `git log --oneline -3`.

Then Day 22: protected routes (redirect to `/login` when not logged in; admin routes later) and `PUT /api/users/me`.

Add Day 21 interview questions (Context vs localStorage, why call `/users/me` on load, what an interceptor does, why logout clears state AND storage).

---

## 11. Instructions for the Next Chat

- **Language/tone:** Hinglish (Roman script), friendly mentor, "bhai" is fine. Beginner learning MERN. She sometimes swears when frustrated (e.g. about repeating git prompts): stay calm, explain, give the fix; don't mirror or over-apologise. She sometimes dictates in Hindi; ask her to restate if garbled. Short answers like "done" are common: ask for outputs when they matter.
- **Teaching style:** one small step at a time; short concept, then **complete code** (she usually says "code do"), "what's new" notes, exact test checklist, one "chhota sawaal" (answers deferred). For files you haven't seen, ask her to paste them (one per code block) or give only targeted edits; never invent whole existing files. Always name the file and path.
- **Verify, don't assume:** she often skips pasting git output; always ask for `git status` + `git log --oneline -3` after commits and don't claim success without it. Watch for typos and wrong-folder mistakes (prompt path must be `C:\Projects\Campus_Loop`).
- **Security habits to enforce:** never paste `.env` values, connection strings, passwords or `JWT_SECRET`; check `git status` for `.env`/`node_modules` before committing; backend must repeat all frontend validation.
- **Do not repeat completed work** (Sections 3 and 4). **Do not bring back tickets.**
- **Preserve decisions:** React + Vite (JS), Tailwind v4 (`@theme` tokens brand-50/100/500/600/700, night, night-card; `font-heading`), class-based dark mode (keep light classes, append `dark:`), Layout + `Outlet`, dummy data in `src/data/*.js` (named exports) until each module gets its API, 7 PRD categories, honest copy (no fake counts/ratings/trust scores/impact numbers/chats; forms say "demo only" until saving works), Lost & Found separate from Marketplace, no sensitive info in public Found reports, SmartMatch/AI never invent listings, AI content needs user approval.
- **Environment:** Windows, PowerShell, VS Code, `C:\Projects\Campus_Loop` (`client/` on 5173, `server/` on 5000), repo `anjaligupta061/CampusLoop`, branch `main`, Node v24.17.0, Atlas Cluster0 (`campusloop` database).
- **Start of next session, in order:** (1) brief greeting, (2) `git status` + `git log --oneline -5`, commit this progress file, (3) Section 7 checks, (4) start both servers, (5) begin Day 21 Step 1.

---

## 12. Quick Status Table

| Area | Status |
|---|---|
| Frontend pages (Home, Marketplace, Details, Dashboard, Create Listing, Lost & Found, Report, Need Board, Post Need, Profile, Messages) | Done with dummy data; forms save nothing |
| Express server, MongoDB Atlas connection, `/api/health` | Done (Day 17), DNS workaround in `index.js` |
| User model | Done |
| Register API | Done (Day 18) |
| Login API (JWT) | Done (Day 19) |
| `auth` + `requireRole` middleware, `GET /api/users/me` | Done (Day 19); `requireRole` unused |
| Axios helper, Register page, Login page | Done (Day 20) |
| AuthContext, Navbar Login/Logout, auto-login | **Next — Day 21** |
| Protected routes, `PUT /api/users/me`, real Profile | Day 22–23 |
| Listing/Lost & Found/Need/Requests backend | Not started |
| Socket.IO chat, notifications, LoopBack | Not started |
| SmartMatch, AI assistant, LoopTrust, LoopImpact | Not started |
| Admin, security hardening, testing, deployment | Not started |
| Tickets | CANCELLED |