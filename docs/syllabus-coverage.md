# Front End Engineering II coverage

CrowdSolve is one integrated project. The mini projects in the syllabus are examples of the same concepts, so the corresponding features use community data rather than unrelated counter, cart, movie or portfolio screens.

| Lectures | Where to show the topics |
| --- | --- |
| 1–6 | Semantic landmarks, labels, skip links, responsive Flexbox/Grid and media queries: `Landing.jsx`, `Navbar.jsx`, `index.css`, `landing.css`. Accessibility is basic and has not been formally audited. |
| 7–12 | JavaScript variables, functions, arrays, objects and loops: page list transformations and `src/data/`. The public responsive landing page covers the landing exercise. DevTools, VS Code and Git/GitHub are workflow topics that source code alone cannot prove. |
| 13–18 | ES modules, destructuring, spread, promises, async/await, JSON, browser storage: `useAppStore.js`, `AuthContext.jsx`, `crowdsolveApi.js`. Weather uses `fetch`; React forms use event handlers. Polls and issue workflows provide interactive state exercises. |
| 19–24 | Vite setup, events and controlled forms: `main.jsx`, `Login.jsx`, `ReportIssue.jsx`. Upvote and RSVP are counter-like interactions. |
| 25–30 | JSX, components, props, local state, lists and conditional rendering: `src/components/` and `src/pages/`. |
| 31–36 | `useState`, `useEffect`, `useRef` (focus invalid report), `useMemo` (lists and stats), `useCallback` (toast), composition and custom hooks. Dashboard weather is the weather exercise. |
| 37–42 | React Router, nested issue/event routes, `:id` params, protected pages and 404: `App.jsx`, `ProtectedRoute.jsx` and detail pages. |
| 43–48 | Sidebar, bottom navigation and multipage SPA: `Navbar.jsx`, `BottomNav.jsx`, `App.jsx`. |
| 49–54 | Context for auth/theme/toasts; Zustand for shared content; async loading/error/retry and dashboard: `src/context/`, `useAppStore.js`, `Home.jsx`. |
| 55–60 | Controlled forms, validation and reusable inputs: `Login.jsx`, `AdminSignup.jsx`, `ReportIssue.jsx`, `Input.jsx`, `Select.jsx`, `TextArea.jsx`. |
| 61–66 | Edit/confirm modals, tabs, select dropdowns, toasts, search/filter/sort: `src/components/common/`, `Issues.jsx`, `Community.jsx`. |
| 67–72 | Axios and json-server issue/post CRUD, loading/error/retry, debounced searches, five-at-a-time post feed with an observer and manual button, Open-Meteo weather. Feed loading slices local data; it is not server pagination. |
| **73–78 (CE3)** | **Jest unit tests** for debounce and dashboard stats; **React Testing Library integration tests** for guest, resident and admin routes in `src/test/`. `React.memo` and `useMemo` keep stats stable; `React.lazy` and `Suspense` split pages. |
| **79–84 (CE3)** | **Re-render example:** dashboard clock updates without changing memoized stat props. **Build:** `npm run build`. **Environment:** `.env.example` and `VITE_API_URL`. **Deployment:** `vercel.json` provides SPA rewrites; the API is hosted separately. Dashboard cards are the tested component set. |
| **85–90 (CE3)** | **Capstone review:** run `npm test`, `npm run lint`, `npm run build`; review guest/resident/admin routes, CRUD with the API online and offline, mobile layout, and direct visits to nested URLs after deployment. Fix observed regressions before submission. |

## Practical limits

- Demo credentials and roles are kept in browser localStorage and are not production security.
- Only issues and posts call the local REST API; failed changes queue for replay on retry. Other collections stay in browser storage and are not shared across browsers.
- The Phase 2 and 3 PostgreSQL design submissions in `output/` are separate academic artifacts. The React app does not use that schema.
