# Aditya Agarwal - React Portfolio

A simple personal portfolio website demonstrating client-side routing between Home, About, and Blog pages.

## Run in VS Code

1. Extract the ZIP.
2. Open the `Task-15` folder in VS Code.
3. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown by Vite (usually http://localhost:5173).

## Routes

- `/` - Home page with a short introduction.
- `/about` - About page with education, skills, and areas of interest.
- `/blog` - Blog page with learning notes about Java/DSA, React, and project learning.

## React Router concepts used

- `BrowserRouter` enables routing for the app.
- `Routes` groups the route definitions.
- `Route` maps each URL path to a page component.
- `NavLink` navigates between pages and applies an active style.
- `Link` navigates between pages from inside a component.
- The `*` route displays a 404 page for unknown paths.

The navigation is handled on the client side by React Router. The visible page content is a personal portfolio, not instructions about routing.
