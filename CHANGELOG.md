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

**2026-12-19 — Note:** Wording in the Header and component organization entry was edited directly by the student.

## 2026-12-19 — TanStack Router route declaration

- **Did:** Compared file-based and code-based routing. The student added `@tanstack/react-router` to the project.
- **Options considered:** File-based and code-based routing. Compared the file structure, explicit and generated route trees, and how each approach represents nested routes. Reading: TanStack Router's File-Based Routing and Code-Based Routing guides.
- **Decision & justification:** File-based routing, following TanStack's documented recommendation. Студентка выбрала базовый подход: «что изначально рекомендуют, то мы и возьмем». Она хочет сначала увидеть базовую версию TanStack, а в следующем проекте попробовать другой подход.
- **Concepts explained:** File naming conventions, generated route trees, explicit parent route relationships, and router configuration.
- **TODO:** Configure the TanStack Vite plugin, create the root route, and decide the URL schema for the catalog, pagination, search, and details.
- **Skills used:** /options, /log-decision.

## 2026-12-19 — Catalog path and header navigation

- **Did:** Discussed the first route paths and how to connect Header navigation to TanStack Router. The student configured the Vite plugin and created `src/routes/__root.tsx`.
- **Options considered:** `/` or `/characters` as the catalog path. `Link` or programmatic navigation for the Header. Checked the task requirements and TanStack navigation documentation.
- **Decision & justification:** `/characters`. Студентка считает, что этот путь «более полно описывает происходящее на экране», и хочет понятные названия маршрутов. Для Header выбран `Link`, поскольку «нам нужно просто сделать переход на другую страницу».
- **Concepts explained:** Root route, shared layout, parent and child outlets, semantic links, and programmatic navigation.
- **TODO:** Define the catalog and About routes, connect the root layout and Header links, and decide the pagination, search, and detail URL schema.
- **Skills used:** /explain, /options, /log-decision.

## 2026-12-19 — Root layout and starter test

- **Did:** The student connected `RouterProvider`, created the catalog and About routes, moved the shared layout and its styles into the root route, and removed `App.tsx` and `App.test.tsx`. She connected the Header links and unified the font weight and family across link states to prevent layout shifts.
- **Options considered:** Keep the application shell in `App` or move it into the root route. Discussed adapting the starter smoke test now or returning to it during the testing stage.
- **Decision & justification:** Root layout, following the TanStack documentation. Deferred by student — the starter test was removed and replacement tests will be addressed later: «я решила, что мы потом с тестом разберемся».
- **Concepts explained:** `RouterProvider`, root layout, `Outlet`, the old smoke test's dependency on `App`, and active-link styling through `aria-current`.
- **TODO:** Decide the URL schema, revisit the unit testing strategy and E2E scope, and restore the unit test suite before pushing.
- **Skills used:** /log-decision.

## 2026-12-19 — Test file organization

- **Did:** Discussed where to place Vitest/RTL tests after the first routing commit and the pre-push test failure caused by the removed starter test. The student wrote her first routing smoke test using the real route tree and memory history; Vitest passed it.
- **Options considered:** Centralized tests under `src/tests/` or colocated tests alongside their components and routes. Compared discoverability, file organization, and TanStack Router's route-file naming conventions. Reading: `docs/README.md` (Unit testing strategy) and TanStack Router's File Naming Conventions guide.
- **Decision & justification:** Colocate tests. Студентке «удобнее держать тесты рядом с компонентами»; при необходимости она готова позднее их перенести.
- **Concepts explained:** Vitest/RTL test placement, separate Playwright E2E tests, the TanStack route-file ignore prefix, testing navigation with memory history and `RouterProvider`, and awaiting `findByRole`.
- **TODO:** Decide the remaining unit test scenarios and E2E scope.
- **Skills used:** /log-decision.

## 2026-12-19 — Root URL behavior

- **Did:** Discussed the behavior of `/` after setting up the catalog and About routes. The student added an index route with a `beforeLoad` redirect; the generated route tree was refreshed and TypeScript passed. The student confirmed the redirect works in the browser.
- **Options considered:** Redirect `/` to `/characters`, or render a separate home page. Considered the existing Figma screens, intended landing experience, and recognizable route names. Reading: TanStack Router's File-Based Routing and redirect API documentation.
- **Decision & justification:** Redirect `/` to `/characters`. Студентка «не видит никакого контента для отдельной страницы»; каталог и About уже имеют свои собственные маршруты.
- **Concepts explained:** The distinction between the root layout and index route, plus route-level redirects before rendering.
- **TODO:** Add automated coverage for the redirect and connect the 404 page.
- **Skills used:** /options, /log-decision.

## 2026-12-19 — Not found handling

- **Did:** Discussed how TanStack Router handles unknown paths and how the handler relates to nested layouts. The student created and styled `NotFoundPage`, connected it to the router-wide default handler, added the catalog return link, and confirmed the behavior in the browser.
- **Options considered:** A root-route `notFoundComponent` or a router-wide `defaultNotFoundComponent`. Considered route-specific error screens, shared fallback behavior, and the closest matching layout. Reading: TanStack Router's Not Found Errors guide.
- **Decision & justification:** `defaultNotFoundComponent`. Студентка объяснила: «у меня одна общая страница ошибки» и она не видит смысла подключать несколько обработчиков.
- **Concepts explained:** Route-specific handlers, the router-wide default handler, fuzzy not-found matching, and semantic page structure within the shared layout.
- **TODO:** Add automated coverage for unknown URLs and the return link.
- **Skills used:** /explain, /options, /log-decision.
