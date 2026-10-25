# CrowdSolve demo script

## Public landing page

1. Open `/` without signing in. Introduce CrowdSolve as a community app for Rajpura.
2. Click through the streetlight report until it is resolved. Then use the feature tabs to try a post like, event interest, poll vote, notification, and admin chart. Explain that these labelled examples do not change the real app.
3. Show the feature tour and click through Reported, Under Review, In Progress, and Resolved in the interactive walkthrough.
4. Compare the Resident and Admin cards, then select **Join as a resident** to open the signup form, or **Log in** to use a demo account.

## Resident walkthrough

1. Choose **Resident demo** on the login page, then log in. The neighborhood overview is at `/dashboard`.
2. Open **Report Issue** and try to submit a short title or description to show field errors.
3. Enter a realistic report, add a photo preview, and submit. Show the success toast and the new issue in the list.
4. Search for the issue, change the category filter, and sort by most upvoted.
5. Open **Community**, create a post, like it, and add a comment. Load more posts to show pagination.
6. Open **Polls**, vote once, then try another option to show the one-vote rule.

## Admin walkthrough

1. Log out, choose **Admin demo**, and log in. To demonstrate registration, use **Create an Admin account with a code** instead.
2. Open the issue from its detail link and change the status.
3. Show the status timeline and the new notification.
4. Open **Admin dashboard** to show the category chart and management links.
5. Open **Updates** to publish an official update, then **Polls** to create a poll.

## Explain the data flow

React Context holds the demo user and theme. Zustand keeps shared issues, posts, events, and polls available to every page. Issue and post changes update browser storage immediately and use Axios to call json-server. The other demo data is saved in browser storage. This keeps the demo usable when the API is unavailable while still showing normal REST requests when both services are running.

The landing page is a public route. Protected routes send logged-out visitors to Login and remember their destination. After login, the app returns to that destination. The signup link uses a query parameter to open the signup form directly. Landing animations use CSS, respect reduced-motion preferences, and have a pause button. Each example uses simple React state.
