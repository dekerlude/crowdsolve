# CrowdSolve Community App

## Project phases

- **Phase 1:** the original community MVP, preserved in commit `468c0ea`.
- **Phase 2:** authentication and roles, shared state, REST API integration, interactive community features, and the warm responsive design. The current branch contains this version.

The Phase 2 changes build on the Phase 1 Git history. The demo script and syllabus slide are in `docs/`.

CrowdSolve is a responsive community app for Rajpura. A public landing page introduces the features, then residents can sign in to report and follow local issues, post updates, join events, and vote in polls. It is built with React 19 and JavaScript.

## Run the project

```bash
npm install
npm run dev
```

`npm run dev` starts both the Vite app and the local JSON REST API. Open the address printed by Vite (usually `http://localhost:5173`). The REST API runs at `http://localhost:3001`.

## Demo accounts

Open **Log in** from the landing page. A presentation account button fills the email and password; select **Log in** to continue.

| Role | Email | Password |
| --- | --- | --- |
| Resident | resident@crowdsolve.com | resident123 |
| Admin | admin@crowdsolve.com | admin123 |

- **Resident:** report issues, comment, upvote, post, RSVP, and vote.
- **Admin:** all resident features, plus manage issues, posts, comments, events, polls, updates, and notifications, and view issue analytics.

Regular signup creates a Resident account. Admin registration requires the community admin code. Accounts and sessions are stored in this browser for the project demonstration; this is not server-enforced authentication.

## Main routes

- `/` — public landing page, visible with or without an account.
- `/login` — login, with `/login?mode=signup` opening the signup form directly.
- `/admin-signup` — Admin registration.
- `/dashboard` — signed-in neighborhood overview.
- `/admin` — Admin control center.

The app logo returns to the public landing page. **Overview** in the sidebar and mobile navigation opens the dashboard. Login returns to a requested protected page, or the dashboard by default.

## Features

- Live dashboard, upcoming events, and current Rajpura weather from Open-Meteo.
- Issue and community search, filters, sorting, and a paged community feed.
- Issue detail and event detail pages, with a status timeline and notifications when status changes.
- Per-user upvotes, likes, poll votes, and event RSVPs.
- Validated issue reporting with similar issue suggestions and image preview.
- Dark mode, role-aware controls, toasts, loading placeholders, retry messaging, and an error boundary.
- JSON REST CRUD endpoints for issues and posts, called with Axios.

## Frontend design

The landing page uses mist, sand, amber, terracotta, and walnut. Three short sections introduce an interactive issue walkthrough, a tabbed feature explorer, and Resident/Admin access. The dashboard focuses on actual app activity.

- Landing content is in `src/pages/Landing.jsx`; its isolated styles are in `src/styles/landing.css`.
- The illustrated issue journey is in `src/components/landing/ProductPreview.jsx`. Likes, event interest, polls, notices, and a sample admin chart are in `FeatureExplorer.jsx`.
- These labelled examples use local React state and never change community records.
- A small `IntersectionObserver` reveals sections once on scroll. CSS handles entrance animations, floating notices, and hover transitions.
- The footer includes a pause-animations control. Reduced-motion preferences also disable motion.
- App colors, spacing, and responsive layouts are in `src/index.css`.
- `PageHeader.jsx` and `Icon.jsx` are reusable JavaScript components.
- Desktop navigation becomes a drawer and bottom navigation on smaller screens.
- The entire app shares the mist, sand, amber, terracotta, and walnut palette through CSS variables. Dark mode uses warm brown surfaces; the public landing page keeps a light presentation.
- Google Fonts need an internet connection, with system font fallbacks. The landing visuals use HTML, CSS, and the existing SVG icon component.

## Where to find the syllabus topics

| Topic | App location |
| --- | --- |
| React Context | `src/context/AuthContext.jsx`, `src/context/ThemeContext.jsx` |
| Global state | `src/store/useAppStore.js` (Zustand) |
| REST API and Axios | `src/api/crowdsolveApi.js`, `db.json` |
| Routing and lazy loading | `src/App.jsx`, `src/pages/` |
| Search and debounce | `src/pages/Issues.jsx`, `src/pages/Community.jsx`, `src/hooks/useDebounce.js` |
| Reusable form fields | `src/components/common/FormField.jsx`, `Select.jsx`, `TextArea.jsx` |
| Roles | `src/context/AuthContext.jsx`, `src/pages/Updates.jsx`, `src/pages/IssueDetail.jsx` |
| Weather API | `src/pages/Home.jsx` |
| Admin analytics | Protected `/admin` route and category chart |

## How data moves through the app

Pages read and update shared data through the Zustand store. Issues and posts are saved in browser storage immediately and also sent to the local JSON API with Axios. Events, polls, announcements, and notifications use browser storage. Context provides the signed-in demo user and theme preference.

## Build for hosting

Run `npm run build`; the static site is written to `dist/`. For a hosted app, deploy the `dist/` folder to Vercel or Netlify and host the JSON API separately. Set `VITE_API_URL` to the hosted API address before building. No API key is needed for Open-Meteo.
