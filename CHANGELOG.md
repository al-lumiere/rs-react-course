# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Router choice

- **Did:** Discussed the implementation plan for the Figma catalog and chose a routing library.
- **Options considered:** React Router and TanStack Router. Criteria were nested routes, URL params and typing, data loading, learning effort, and compatibility with later state and query libraries. Reading: `docs/router.md` (Getting Started / API Reference) and the TanStack Router overview.
- **Decision & justification:** TanStack Router. «React Router это база» и «TanStack, ну более новый и мне кажется и с ним работала уже». Студентка уточнила, что смутно помнит свой прежний опыт и хочет продолжить с TanStack Router.
- **Concepts explained:** Client-side navigation, nested layouts with `Outlet`, path and query parameters, and URL-synced pagination and search.
- **TODO:** Study the TanStack Router setup and decide the URL schema, unit testing strategy, and E2E scope and structure as we reach those steps.

## 2026-12-18 — Header and component organization

- **Did:** The student created and styled `Header`, connected global styles, and adjusted the application layout and shared horizontal gutter.
- **Options considered:** A shared `components/` directory or a separate `features/` grouping. Discussed application size, related responsibilities, and reuse.
- **Decision & justification:** Общая папка `components`. По словам студентки, ментор объяснила, что в таком маленьком приложении «не видит смысла делить на фичи, компоненты». Студентка разместила Header в `components` и продолжает работу с этой структурой.
- **Concepts explained:** Root layout and nested outlets, separation of route definitions from UI components, CSS variable resolution, container padding, default paragraph margins, and active navigation styling.
- **TODO:** Choose how to define TanStack Router routes and connect Header navigation before moving on to URL schema and data loading.
- **Skills used:** /explain, /options, /review, /log-decision.
