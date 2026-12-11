# CrowdSolve Viva Preparation

## Evaluation III: what to demonstrate

Start with the public landing page, then log in as a resident and report an issue. Open its detail page, add a comment, and show search/filtering. Log in as admin, change the issue status, and show the notification and category chart. Finish with the actual `npm test`, `npm run lint`, and `npm run build` output, the GitHub commit history, a successful check run, and the deployed URL if available. Give each team member a real module they can explain and demonstrate; do not assign authorship from this guide.

**Why these changes?** The issue/post store saves changes locally and queues failed API writes, replaying them on Retry. Polls store each resident's selected option separately. React lazy routes split page code, and memoized dashboard stats avoid re-rendering those cards when the clock changes. Jest tests cover route access, form validation, store retry behavior, votes, stats and debounce. These are design choices to explain, not claims that checks or deployment have passed.

**Likely CE3 viva questions:** What is the difference between a unit and integration test? Why use `React.memo` with a stable prop? What happens when a lazy page loads? Why can a front-end role check be bypassed? How does a failed write reach the API on Retry? Why does Vite need `VITE_API_URL` at build time? What would change for a real multiuser production app?

## How to describe the project

CrowdSolve is a responsive React single-page app for a Rajpura community. Residents can report and follow local issues, post updates, comment, join events and vote in polls. Admins have additional controls to manage community content and update issue statuses. Phase 1 established the interactive community MVP; Phase 2 added role-aware demo authentication, shared state, REST API calls, more complete issue workflows, admin analytics and a public landing page.

**Be precise about the demo:** this is a front-end academic prototype. Accounts and roles are stored in browser `localStorage`; authentication and admin permissions are not enforced by a secure server. Issues and posts use a local `json-server` REST API with Axios and also have browser-storage fallback. Events, polls, announcements and notifications are persisted in browser storage. Weather comes from Open-Meteo.

## Balanced speaking split for four people

This assigns equal viva coverage, not verified authorship. The repository does not record who implemented each feature. Each person should describe the part they actually worked on, and use “I’ll explain/present this module” for any part they are presenting on behalf of the team.

| Person | Main area to present | Phase 1 syllabus to connect | Phase 2 syllabus to connect | Demo moment |
|---|---|---|---|---|
| **Kartik** | Public landing page, responsive layout, navigation, dashboard, theme and live weather | HTML semantics, CSS layout, Flexbox/Grid, responsive design, accessibility basics; React component structure and conditional rendering | SPA page structure, reusable UI, theme context, third-party API, loading states | Start on the landing page, resize/navigate, then show dashboard weather and theme toggle |
| **Yashik** | Login/signup, resident/admin roles, profile, protected routes and admin access/analytics | JavaScript objects/functions, controlled forms, validation, React state and effects, router basics | Auth Context, role-aware UI, protected routes, forms and validation, admin dashboard | Sign in as resident, explain protected navigation, then show admin-only access and chart |
| **Khushveer** | Issue reporting, issue list/detail, search/filter/sort, REST persistence, status timeline and notifications | Forms/events, reusable components, lists and conditional rendering, hooks, dynamic routes, async JavaScript | Axios/REST CRUD, debounce, loading/error/retry, status updates and notification flow | Report an issue, find it, open details, then change status as admin and show the timeline |
| **Priyanshi** | Community posts/comments/likes, events/RSVPs, polls, updates and shared data behavior | Arrays/objects, map/filter, state updates, forms, local persistence and component composition | Zustand global state, content interactions/CRUD, client-side load more, modals/tabs/toasts | Add or like a post, then show event RSVP, poll voting and an official update |

**Shared opening and closing:** Kartik can introduce the problem and goal; each person gets roughly the same speaking time (about one quarter). End with a short team explanation of limitations and possible next steps.

## Phase 1 syllabus (lectures 1–42): what is covered

| Lectures | Syllabus topics | Evidence in CrowdSolve | Coverage / what to say was not built as a separate exercise |
|---|---|---|---|
| 1–6 | HTML structure/semantic tags/accessibility; CSS fundamentals, box model, Flexbox, Grid, responsive design/media queries | React pages use semantic elements, labels and ARIA in places; styles use Flexbox/Grid, breakpoints, shared CSS variables and mobile navigation | These skills are integrated in the app; no separate Phase 1 static responsive landing-page exercise is part of the original MVP. The public landing page was added for Phase 2. Accessibility is basic, not a formal audit. |
| 7–12 | JavaScript basics, functions, arrays, objects, loops, DevTools, VS Code, Git/GitHub; static landing-page mini-project | JavaScript functions, array operations and objects appear throughout; Git history has separate Phase 1 and Phase 2 commits | No standalone static landing-page mini-project in the original MVP. DevTools/VS Code use is a workflow, not something the source code can prove. |
| 13–18 | ES6, `let`/`const`, arrow functions, destructuring, spread/rest, modules, promises, async/await, fetch, DOM/events, storage/JSON, forms; interactive to-do mini-project | ES modules, modern syntax, event handlers, controlled forms, JSON browser storage and async API work are used. Current app uses `fetch` for weather and Axios for the local REST API. | React event handlers are used instead of direct/manual DOM manipulation. No separate to-do mini-project. |
| 19–24 | Events/forms/controlled components; React with Vite/CRA; counter mini-project | The project uses Vite and controlled React forms for login, reporting, posts and admin edits | No separate counter mini-project. |
| 25–30 | React, components, JSX, props, state, lists and conditional rendering | Core app is component-based; pages render data lists and role/loading/empty states | Covered as part of the application rather than a separate introductory React exercise. |
| 31–36 | `useState`, `useEffect`, `useRef`, `useMemo`, `useCallback`, composition, custom hooks, lifting state/prop drilling; weather/notes mini-project | `useState`, `useEffect`, `useMemo`, `useCallback` and custom hooks are used. Weather is integrated on the dashboard. Phase 1 lifted shared data through props; Phase 2 uses Zustand. | No `useRef` usage was found. No separate notes mini-project. |
| 37–42 | Router basics, nested/dynamic routes, route params, protected routes, 404 | React Router handles page routes, dynamic issue/event detail routes, protected pages and a 404 page | Routes are declared as a flat route list rather than a deeply nested route tree. |

## Phase 2 syllabus (lectures 43–72): what is covered

| Lectures | Syllabus topics | Evidence in CrowdSolve | Coverage / what is not implemented |
|---|---|---|---|
| 43–48 | Navigation/page structure, multi-page SPA and routing | React Router SPA, desktop navigation, mobile bottom navigation, page/detail routes | Covered in the working app. |
| 49–54 | Context API, state architecture (Redux Toolkit or Zustand), async state/loading/errors; shopping cart/dashboard mini-project | Auth, theme and toast use Context; Zustand shares app data; API loading/error and retry UI exist; dashboard summarizes community activity | Zustand is used instead of Redux Toolkit. No shopping-cart mini-project. The app dashboard is the comparable project view. |
| 55–60 | React forms, validation, reusable input components | Shared input/select/textarea/form-field components and validation in login, signup and issue forms | Forms are custom React forms; no separate registration-form mini-project. |
| 61–66 | Modal, tabs, dropdowns, toast, search/filter/sort; registration-form mini-project | Edit/confirm modals, landing feature tabs, select controls, toast messages, issue/community search, filters and sorting | These are implemented in the app rather than as a separate registration-form exercise. |
| 67–72 | REST APIs via fetch/Axios, loading/retry/error handling, pagination/infinite scroll, debounce, CRUD, third-party APIs; movie-search mini-project | Axios + json-server CRUD for issues/posts; Open-Meteo via `fetch`; debounce for issue/community search; community feed has client-side “Load more”; loading/error/retry UI | “Load more” is client-side slicing, not server-side API pagination or infinite scroll. Events/polls/announcements/notifications are not persisted through REST endpoints. No movie-search mini-project. |

## Architecture and data flow to explain

1. `App.jsx` wraps the app with Auth, Theme and Toast providers, React Router and an error boundary. Page components are lazy-loaded.
2. `AuthContext` handles the demo account, current user and role. `ProtectedRoute` redirects signed-out users and restricts the admin page.
3. `useAppStore` (Zustand) holds issues, posts, events, polls, announcements and notifications. It reads/writes browser storage and exposes update actions.
4. The Axios helper in `src/api/crowdsolveApi.js` calls json-server for issue and post reads/writes. Store actions update the local UI first, then attempt the API call; if it fails, saved browser data keeps the demo usable.
5. Dashboard weather is fetched from Open-Meteo. Search inputs use a debounce hook; lists use array filtering/sorting and React rendering.

## Questions the examiner may ask

**Why React?** It lets us split the interface into reusable components and update only the UI affected by state changes.

**What is a SPA?** A single-page application loads the main shell once and changes views client-side through routing, without a full document reload for each page.

**Context vs Zustand?** Context provides a value through the component tree and suits cross-cutting concerns like user/theme/toasts. Zustand is a small external store that makes shared feature data and update actions easy to access from many pages.

**What is a controlled component?** A form element whose value is driven by React state; its `onChange` handler updates that state. This lets the app validate and submit the current value.

**What does debounce do?** It waits until typing pauses before applying the search query, reducing unnecessary filter work while the user is still typing.

**What is REST CRUD here?** GET reads issues/posts; POST creates; PUT updates; DELETE removes them. Axios sends those requests to json-server.

**What if the API is down?** Loading the API data shows an error/retry message and retains browser-saved demo data. Create/update actions also update local state first; API failures are caught so the demo remains usable.

**Is this production authentication?** No. It is a browser-only demonstration. Account records, passwords and roles are stored in local storage, so a real deployment needs server-side authentication, password hashing, authorization checks and a database.

**Is load more infinite scroll or server pagination?** No. The community page reveals more of the already-loaded filtered posts in batches. It does not request the next page from the API and does not auto-load on scroll.

**What would you improve next?** Add a real backend with secure authentication and role checks; persist every feature through API endpoints; add server pagination, tests, and a documented accessibility review.

## Short team presentation script

“CrowdSolve is a community app that helps residents report local problems and stay informed about what is happening in their neighborhood. In Phase 1, we built the React community MVP with issue reporting, posts, events, polls and responsive navigation. In Phase 2, we added a public landing page, demo resident/admin roles, shared Context and Zustand state, REST CRUD for issues and posts, issue status history and notifications, dashboard weather, and admin analytics. The app demonstrates the course concepts, while authentication and storage are still prototype-level and would need a secure backend for real-world use.”

## Before the viva

- Agree who will present each area and align the split with actual individual contributions.
- Practise a single resident-to-admin story: sign in, report an issue, search it, sign in as admin, change status, then show its timeline/notification and the analytics page.
- Know which data uses the REST API and which data uses local storage.
- Be ready to state honestly that the authentication is a demo and that there is no API server-side pagination or infinite scroll.
