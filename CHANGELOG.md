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

## 2026-12-20 — Catalog URL schema

- **Did:** Compared URL schemes for pagination, search, and an open character detail route. The student installed Zod v4 and defined the search schema directly in `validateSearch`, with defaults for missing values. She chose to surface validation errors for invalid page values. The student confirmed that opening the catalog without query parameters produces `/characters?page=1&search=` in the browser, then renamed `search` to `name` to match the character API's name filter.
- **Options considered:** Search parameters for page and search with a nested character ID path (`/characters/42?page=2&search=rick`), or a dynamic page path and nested character ID (`/characters/page/2/42?search=rick`). Compared URL readability, preserving list state during detail navigation, validation, and route structure. Reading: `docs/router.md` (Basic Routing and Hooks) and TanStack Router's Search Params and Path Params guides.
- **Decision & justification:** Use search params for page and search, and a nested path param for the character ID. Студентка выбрала первый вариант, потому что он кажется ей «интереснее ... в реализации».
- **Concepts explained:** Path and search parameters, typed search validation, `Route.useSearch`, `Route.useParams`, updating URL state through router navigation, and Zod v4 defaults versus fallbacks.
- **TODO:** Connect pagination, search, data loading, and the nested character detail route; keep the current page in the URL through all navigation. Define the user-facing validation error UI.
- **Skills used:** /options, /explain, /log-decision.

## 2026-12-20 — Catalog data loading

- **Did:** Compared TanStack Router route loaders with fetching in a component using `useEffect`. The student defined the API character and paginated response types, wrote `fetchCharacters` with typed return data, URL search parameters, and an HTTP status check, connected it through `loaderDeps` and `loader`, and read the response with `Route.useLoaderData`. She mocked the API function in the routing test, confirmed the test passed, and pushed the changes.
- **Options considered:** Route-level fetching with `loader` and `loaderDeps`, or component-level fetching with `useEffect` and local request state. Considered dependency changes, loading and error behavior, and learning goals. Reading: TanStack Router's Data Loading guide.
- **Decision & justification:** Route loader. Студентка уже много работала с `useEffect` в первом задании и хочет попробовать новую для неё возможность: «loader ... это новая фича. Почему бы не попробовать его?»
- **Concepts explained:** Route-level loading, loader dependencies derived from validated search params, `Route.useLoaderData`, typed async API responses, and mocking a module's async function with Vitest.
- **TODO:** Connect pagination and search controls, and handle loading, empty results, and errors.
- **Skills used:** /options, /log-decision.

## 2026-12-20 — Catalog list rendering

- **Did:** The student transferred the character row and list from the Figma Make reference, adapted them to CSS Modules, displayed real avatar URLs and names from the API, and passed loader results into `CharacterList`. TypeScript, Oxlint, and the routing test passed; the student confirmed the list appears in the browser.
- **Options considered:** Use the project’s existing shared component organization and the Figma Make list/row markup, adapting its static demo data to typed API data.
- **Decision & justification:** Continued the student's prior decision to keep visual components in `components/` and adopted the `CharacterRow` and `CharacterList` names used in the visual reference.
- **Concepts explained:** Typed character props, list rendering with stable keys, optional selected ID, decorative image alternatives, and CSS attribute selectors for selection styling.
- **TODO:** Add pagination and search, remove temporary diagnostic text, and connect selection to the detail route.

## 2026-12-20 — Page layout styles

- **Did:** Compared the catalog route with the Figma Make `Catalog.tsx` and `Catalog.css` screen layout and discussed where to place route-level styles.
- **Options considered:** CSS Modules alongside route files in `src/routes/`, or page-level CSS Modules together in `src/styles/` with the existing root layout styles.
- **Decision & justification:** Keep page-level styles in `src/styles/`. Студентке удобнее хранить стили страниц отдельно, поскольку `RootLayout` уже оформлен таким же образом.
- **Concepts explained:** Route components as page content, shared root layout, page-level versus component-level CSS Modules, and the route generator's treatment of CSS files.
- **TODO:** Adapt the catalog screen layout and style the About route when its content is implemented.

## 2026-12-20 — Pagination navigation

- **Did:** Discussed how pagination controls update the validated URL state; the student created the `Pagination` component and CSS Module, rendered links from the API page count, connected current and total pages, and disabled navigation at the boundaries. The student confirmed that page navigation preserves the name filter; TypeScript and Oxlint passed.
- **Options considered:** Declarative navigation using TanStack `Link` and its `search` prop, or buttons with a `useNavigate` handler. Considered retaining the current name filter, disabled states, and active-page styling. Reading: TanStack Router's Writing Search Params guide.
- **Decision & justification:** Use `Link`. Студентке «удобнее линк использовать» for pagination, continuing the declarative navigation approach used in the Header.
- **Concepts explained:** Updating URL search params while preserving other values, the current page as route state, and deriving links from the total page count.
- **TODO:** Limit the visible page numbers to a compact range, add automated pagination coverage, and implement user-facing loading and error states.
- **Skills used:** /options, /log-decision.

## 2026-12-20 — Compact pagination display

- **Did:** Compared a compact three-page window with a version containing boundary pages and ellipses. The student implemented a moving numeric range, de-duplicated the boundary pages, inserted ellipses in numeric gaps, prevented rendering when no pages are available, and styled numeric active states separately from navigation arrows. The student verified the visual result in the browser. TypeScript, Oxlint, and the existing routing test passed.
- **Options considered:** Show neighboring page numbers only, or show the first and last pages with neighboring numbers and ellipses between non-consecutive ranges.
- **Decision & justification:** Show boundary pages and ellipses. Студентка отметила, что второй вариант ей «чуть больше нравится».
- **Concepts explained:** Separating the visible pagination controls from the full number of available pages, bounded ranges, array indices versus values, spread syntax, `Set`, gap detection, and keyed Fragments.
- **TODO:** Add targeted automated coverage for first/last pages and filtered navigation.

## 2026-12-20 — Search interaction

- **Did:** Compared submitting a search explicitly with applying the search after a typing pause. The student created a controlled `SearchBar`, passed the URL name into it, added a 400 ms timeout with cleanup, navigated with the new name and page 1, and added guarded state synchronization for changes to the URL name. She stored the timer in a ref for immediate Enter confirmation, shared the navigation callback between debounce and Enter, and switched the input's URL name source to `useLocation` so it does not depend on the loaded match. She reported the search works; TypeScript passed and Oxlint reports only a function-length warning.
- **Options considered:** Form submission (including Enter without an explicit button), or debounced live search with optional immediate Enter confirmation. Considered the Figma input-only layout, request frequency, and keeping the visible list synchronized with the URL.
- **Decision & justification:** Debounced search. Студентка уже реализовывала поиск с подтверждением в прошлом задании и хочет попробовать debounce; она также спросила, можно ли сохранить немедленное подтверждение через Enter.
- **Concepts explained:** Debouncing input, timer cleanup, `useRef` for a timer handle, Enter confirmation, `useCallback`, synchronization of draft input with the current URL through `useLocation`, resetting the page to 1 when the applied name filter changes, and passing the TanStack loader's `AbortSignal` to `fetch`. The student connected the abort signal; TypeScript and the existing routing test passed.
- **TODO:** Verify search synchronization with rapid typing and slow requests, add search test coverage, and implement custom loading and unexpected-error UI.
- **Skills used:** /options, /log-decision.

## 2026-12-20 — Empty search results

- **Did:** The student handled list API responses with HTTP 404 by returning an empty paginated response and rendering a message when `results` has no entries, while keeping `SearchBar` available. TypeScript and the existing routing test passed.
- **Options considered:** Treat a character-list 404 as an empty response for any requested page, or distinguish no matches on the first page from an out-of-range page and surface the latter as an error.
- **Decision & justification:** Keep the general empty-list handling for character-list 404 responses. Студентка отметила, что обычная навигация уже ограничена допустимыми страницами и пользователь не может перейти за границы каталога через пагинацию.
- **Concepts explained:** The difference between a missing application route, an HTTP response with no matching list results, and an unexpected request error; handling a typed empty response and keeping the search control mounted.
- **TODO:** Confirm the no-results message and recovery after changing/clearing the query in the browser; add coverage and a custom error UI for unexpected failures.

## 2026-12-20 — Search component scope

- **Did:** Reviewed the `SearchBar` function-length warning.
- **Options considered:** Keep the current component, move navigation into the catalog route and pass a callback, or extract a reusable debounce hook. Considered the available reuse cases, route component size, and the additional complexity of refactoring.
- **Decision & justification:** Keep the current `SearchBar`. Студентка пока не видит повторного применения debounce в проекте и не хочет переносить логику в растущий компонент маршрута только ради устранения предупреждения.
- **Concepts explained:** Component responsibility, navigation callbacks, and the distinction between a lint warning and a lint error.
- **TODO:** Retain the function-length warning for now; revisit the structure if a genuine opportunity for reuse arises. TypeScript, formatting, and the routing test passed, and Oxlint exited successfully with the warning.

## 2026-12-20 — Remaining work sequence

- **Did:** Reconciled the current implementation with the remaining task requirements after the search commit.
- **Options considered:** Finish the static About screen and master-detail route first, or address the remaining unit and E2E test strategy immediately.
- **Decision & justification:** Finish About, then master-detail. Deferred by student — revisit the unit and Playwright test strategy and coverage in a dedicated session tomorrow, after the remaining UI functionality is in place.
- **Concepts explained:** Remaining functional requirements, unit coverage thresholds, user-visible E2E journeys, and deployment with SPA fallback.
- **TODO:** Implement About and master-detail, then decide and implement the remaining test scenarios and deploy the app.

## 2026-12-20 — About page

- **Did:** The student replaced the About route placeholder with the page markup and CSS Module, added her author information and an external link to the official RS School React course, and renamed the Header link to «О проекте».
- **Options considered:** Keep the existing route as the page component and use the previously chosen page-level CSS Module structure.
- **Decision & justification:** Reuse the existing About route and the dedicated styles folder, following the student's earlier page-style organization decision.
- **Concepts explained:** Route content within a shared root layout and native anchor links for external destinations.
- **TODO:** Finish master-detail; revisit automated test coverage and deployment in the next session.

## 2026-12-20 — Master-detail routing

- **Did:** The student added the flat dynamic child route `characters.$characterId.tsx`, rendered it through a second `Outlet` beside catalog results, linked each character row with typed path params while preserving list search params, and derived the selected ID and two-column layout from the active child match. She added `fetchCharacterById`, passed the child loader's path parameter and abort signal to it, and temporarily displayed the loaded character's name. She confirmed the routing behavior works in the browser; TypeScript and the existing routing test passed.
- **Options considered:** The previously selected nested character-ID path with parent search params, using the existing flat file-based route organization.
- **Decision & justification:** Implement details as a child of `/characters`, following the earlier URL-schema decision and the task's nested `Outlet` requirement.
- **Concepts explained:** Dynamic path params, typed links, preserving parent search, nested outlets, optional route matching with `useMatch`, deriving selection and layout from route state, and loading a single API resource with the child's path parameter and abort signal.
- **TODO:** Render the full details panel from Figma, add a close control, and handle loading and missing characters.

## 2026-12-20 — Character details presentation

- **Did:** The student transferred the details panel from Figma, connected the loaded character, displayed its real image, name, species, and status, adjusted the catalog's two-column grid to 3fr/2fr with a full-width details panel, added a close link to the parent route preserving the list search, and registered the loading skeleton as the detail route's `pendingComponent`.
- **Options considered:** Preserve the fixed 322 px panel from the reference within a bounded catalog, or use proportional columns that give the details panel more room.
- **Decision & justification:** Use proportional columns. Студентка хотела, чтобы список занимал меньше ширины, а карточка деталей — больше; выбранная раскладка ей понравилась.
- **Concepts explained:** Relative grid column sizing, component width constraints, responsive layout, passing loaded detail data through props, closing a nested route, discriminated union props, and route-level pending UI.
- **TODO:** Verify pending UI under a slow connection and handle missing character IDs and unexpected errors. TypeScript and the existing routing test passed; formatting remains to be run.

## 2026-12-20 — Missing character handling

- **Did:** Discussed the difference between a missing character resource and a failed request after implementing the details panel. The student changed `fetchCharacterById` to return `null` for HTTP 404, checked the ID in the child loader, and explicitly threw a not-found error targeting the root route for invalid or missing characters. She confirmed the behavior works; TypeScript and the existing routing test passed.
- **Options considered:** Reuse the root 404 page for an unknown character ID, or keep the catalog and render a localized not-found panel. Reading: TanStack Router's Not Found Errors guide.
- **Decision & justification:** Use the common 404 page for a missing character, consistent with the student's earlier preference for a single shared error page.
- **Concepts explained:** API-level 404 versus missing routes, explicit `notFound()` from a loader, and targeting the root route's fallback.
- **TODO:** Confirm the positive-ID guard excludes zero and implement user-facing handling for unexpected request errors.

## 2026-12-20 — Unexpected request errors

- **Did:** Discussed how to replace the TanStack Router default technical error screen for unexpected request failures. The student generalized `NotFoundPage` into `ErrorPage`, registered both variants in the router, and connected the retry button through `router.invalidate()`.
- **Options considered:** Route-specific `errorComponent` or a shared `defaultErrorComponent` configured on the router. Reading: TanStack Router's Data Loading guide (Handling Errors).
- **Decision & justification:** Use a shared error component, following the student's existing preference for common error handling across the application. The student proposed reusing the existing `NotFoundPage` presentation and chose two complete JSX branches because she finds them more readable than separate conditions on several individual elements, accepting a small duplicated catalog link.
- **Concepts explained:** The difference between not-found and request errors, route-level error boundaries, and the option to retry a route loader.
- **TODO:** Add automated error and retry coverage in the testing session. The student confirmed the custom request-error UI and successful retry after restoring the network in Chrome DevTools; the production build and existing routing test passed.

**2026-12-20 — CI status:** The CI run for commit `9d92668` failed at `pnpm coverage` (42.71% statements, 43.87% lines, 38.09% functions, 48.14% branches) and at the unchanged starter Playwright check for the English placeholder heading. These are open items for the testing session the student scheduled for tomorrow.

## 2026-12-21 — Unit and E2E testing strategy

- **Did:** Reviewed the existing router smoke test, the Playwright starter spec, and the initial Vitest coverage report. The student implemented six API unit tests covering HTTP 200, 404, and 500, including URL and abort-signal assertions, six component tests covering pagination, the detail panel, and the debounce/Enter search behavior, and a route integration test for the populated catalog and selected character. All 14 tests passed. Coverage reached 83.89% statements, 86.36% lines, 84.44% functions, and 75.86% branches, meeting every threshold. TypeScript and lint passed; formatting still needs correction.
- **Options considered:** Primarily integrated route/component tests with a mocked API, or focused unit/component tests plus the required route integration tests and browser-level user journeys. Reading: `docs/README.md` (Vitest and React Testing Library).
- **Decision & justification:** The student prefers modular unit/component tests for individual behavior and Playwright for broader flows. «Юнит-тесты лучше делать модульными», whereas Playwright can verify how user clicks and interactions connect the parts of the app. Required routing, pagination, and detail tests will also be covered in Vitest/RTL with mocked network data.
- **Concepts explained:** Unit/component tests, route integration, browser E2E journeys, coverage thresholds, module mocks versus spies on `fetch`, artificial HTTP responses, Arrange–Act–Assert, mock restoration, rejected promises, verifying request arguments, isolated router context, and fake timers for debounce and Enter handling.
- **TODO:** Format the unit/RTL tests, then choose Playwright spec organization and write E2E flows.
- **Skills used:** /test-ideas, /log-decision, /debug-coach.
