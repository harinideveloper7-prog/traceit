# TraceIt — The Lost & Found Network

A multi-page Lost & Found web application built with React and JavaScript that connects people who have lost belongings with people who have found them.

## Features
- **Mock Authentication (`Context API`):** Register, Log In, Log Out, Forgot Password reset, and persistent session state via `localStorage`.
- **Discover Items:** Fetches sample items from a public API via a custom `useFetchItems` hook, with live search, category/type filters, and loading, error, and empty states.
- **Report an Item:** Validated form built with `react-hook-form` that adds new Lost or Found reports straight into application state.
- **Item Details & Claim Requests:** Full item view with claim submission for Found items and self-claim protection so users cannot claim their own reports.
- **My Reports (`useReducer`):** Dashboard displaying the logged-in user's reports, received claim requests, and Accept/Reject actions that sync status updates across the app.
- **Profile Management:** View and edit user profile details with live updates.
- **Routing & Access Control:** Multi-page navigation and `ProtectedRoute` guards using `react-router-dom`.

## Tech Stack
- React (JavaScript) + Vite
- React Router (`react-router-dom`)
- React Hook Form (`react-hook-form`)
- CSS3 (Custom Properties, Grid, Flexbox)

## Run Locally
```bash
npm install
npm run dev# traceit
