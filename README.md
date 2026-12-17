# LinkNest

### Discover. Organize. Share.

LinkNest is a resource management app for discovering useful links and keeping them organized. It brings resource discovery, search, and a dashboard into one place, so useful learning and creative resources are easier to find again.

## Features implemented

- Dashboard with overview, trending resources, recent additions, and activity sections.
- Client-side navigation between Dashboard, Explore, Library, and Collections using React Router.
- Live search state shared by the layout and Explore page.
- Explore filters the current resource data by name, description, category, and subcategory, with an empty state when nothing matches.
- Library and Collections pages currently provide introductory placeholder content.

Resources are currently provided by static frontend data. There is no backend, account system, or persistent saved-resource functionality yet.

## Technology

- React 19 and JavaScript (JSX)
- Vite
- React Router
- Tailwind CSS 4
- Lucide React

## Local setup

Requires Node.js and npm.

```bash
cd frontend
npm install
npm run dev
```

Vite prints the local development URL in the terminal. To create a production build or run the linter:

```bash
npm run build
npm run lint
```

## Project structure

```text
frontend/
  src/
    components/layout/  Shared layout and dashboard components
    data/                Static resource and dashboard data
    pages/               Dashboard, Explore, Library, Collections
    route/               React Router route definitions
    App.jsx              Application route entry
    main.jsx             React entry point and BrowserRouter
```

## Development status

The frontend navigation, dashboard, and client-side Explore search are implemented. Library and Collections are presentational placeholders. Data is static and is not saved between sessions.

## Roadmap

Planned work, not yet implemented:

- Add a Node.js and Express backend with MongoDB persistence.
- Add authentication and user accounts.
- Support saving and managing bookmarks and collections.
- Let users submit resources.
- Add community features for sharing and discovering resources.
