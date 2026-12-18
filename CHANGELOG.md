# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Router choice

- **Did:** Discussed the implementation plan for the Figma catalog and chose a routing library.
- **Options considered:** React Router and TanStack Router. Criteria were nested routes, URL params and typing, data loading, learning effort, and compatibility with later state and query libraries. Reading: `docs/router.md` (Getting Started / API Reference) and the TanStack Router overview.
- **Decision & justification:** TanStack Router. «React Router это база» и «TanStack, ну более новый и мне кажется и с ним работала уже». Студентка уточнила, что смутно помнит свой прежний опыт и хочет продолжить с TanStack Router.
- **Concepts explained:** Client-side navigation, nested layouts with `Outlet`, path and query parameters, and URL-synced pagination and search.
- **TODO:** Study the TanStack Router setup and decide the URL schema, unit testing strategy, and E2E scope and structure as we reach those steps.
