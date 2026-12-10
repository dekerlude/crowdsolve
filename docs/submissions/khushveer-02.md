# Submission 02: Landing page code review

Date: 10 December 2026
Branch: team/khushveer

This note records an assistant-assisted code review requested by Kartik and submitted through the signed-in Khuxhi-000 account. It does not claim that Khushveer personally performed the checks below.

## Files reviewed
- src/pages/Landing.jsx
- src/components/landing/ProductPreview.jsx
- src/components/landing/FeatureExplorer.jsx
- src/styles/landing.css

## Code review findings
- Landing.jsx uses React Router links for signup, login and dashboard access. Local state controls the mobile menu and the pause-animations button.
- ProductPreview.jsx keeps the example issue journey in local component state. Its stages are Reported, Under Review, In Progress and Resolved. It does not write to the community store.
- FeatureExplorer.jsx keeps sample likes, event interest, votes, notices and chart filters in local state. Feature tabs have tab roles and keyboard handlers for arrow keys, Home and End.
- landing.css includes responsive breakpoints at 1050px, 800px and 580px, a paused-motion class and a prefers-reduced-motion rule.
- The assigned files were already present at their correct project paths and matched the prepared submission packet during the repository comparison. No new source changes are claimed by this note.

## Validation limits
Code reviewed; browser testing pending. Static inspection confirms the handlers and styles exist, but does not establish that every interaction, route or layout works in a running browser. No new automated test run or deployment verification was performed for this note.

## Checks still to perform
- Open the landing page on desktop and a narrow mobile viewport.
- Follow signup, login, dashboard and admin links for each relevant account role.
- Complete and reset the issue walkthrough.
- Try the feature tabs by mouse and keyboard, and exercise the sample controls.
- Check pause/resume animation and reduced-motion behavior.

## Viva preparation
Explain local state versus shared application data, how React Router links navigate, how tab keyboard handling updates selection, and how media queries change the layout.
