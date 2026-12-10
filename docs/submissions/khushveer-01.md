# Styles and theme

Date: 10 December 2026
Files reviewed:
- src/index.css
- src/App.css
- src/context/ThemeContext.jsx
- src/hooks/useLocalStorage.js

Work completed: Reviewed theme storage and styling. These files were already on main (Phase 1 and Phase 2), so the upload commits 7e52c97 and 37c40ad show 0 changed files. No source changes made.

Checks performed (Chrome, local dev server, branch team/khushveer):
- Navbar sun/moon toggle switches light and dark: Works
- Theme stays the same after refresh: Works, dark mode stayed after F5
- Mobile layout (Chrome device view): Works, no overlapping

Limitations: Mobile layout tested in Chrome's device view only, not on a real phone.

Viva:
- ThemeProvider (wrapped around the app in App.jsx) keeps a `dark` true/false state.
- On load it reads localStorage key "crowdsolve_theme". Whenever the theme changes, it sets data-theme="dark" or "light" on the <html> tag and saves the choice back.
- index.css defines colour variables, and :root[data-theme='dark'] overrides them, so the whole app recolours at once.
- useTheme() gives any component `dark` and `toggleTheme`. Navbar uses it for the sun/moon button.
- useLocalStorage is a reusable hook that works like useState but also saves to localStorage as JSON, with a fallback if the stored data is broken. ThemeContext doesn't use it; it calls localStorage directly.
