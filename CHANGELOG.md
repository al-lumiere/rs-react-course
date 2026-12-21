# Decision log — Character Catalog (Task 2)

## 2026-12-18 — Router choice

- **Did:** Compared routing libraries and implemented the catalog as a TanStack Router SPA with a shared root layout and nested outlets.
- **Options considered:** React Router and TanStack Router. Criteria were nested routes, typed URL parameters, data loading, learning effort, and compatibility with later state and query libraries. Reading: `docs/router.md` and the TanStack Router overview.
- **Decision & justification:** TanStack Router. Студентка объяснила, что «React Router это база», а TanStack — «более новый и мне кажется, я с ним работала уже». Она хотела освежить свой опыт работы с библиотекой.
- **Concepts explained:** Client-side routing, nested routes, `Outlet`, path and search parameters.

## 2026-12-20 — URL schema for pagination and details

- **Did:** Implemented the catalog at `/characters?page=2&name=rick` and the nested detail route at `/characters/42?page=2&name=rick`. Validated search parameters with Zod, preserved them when opening and closing details, and reset the page to 1 on a new search.
- **Options considered:** Search parameters for pagination and search with a nested character-ID path, or dynamic path parameters for both pagination and the selected character. Criteria were URL readability, shareable URLs, validation, back/forward navigation, and preserving the list state. Reading: TanStack Router's Search Params and Path Params guides.
- **Decision & justification:** Store pagination and search in search parameters and the selected character ID in the nested route's path parameter. Студентка выбрала этот вариант, потому что он кажется ей интереснее в реализации.
- **Concepts explained:** Typed path and search parameters, URL as the source of truth, nested routes, and preserving search parameters during navigation.
- **Skills used:** /options, /explain, /log-decision.

## 2026-12-21 — E2E scope and structure

- **Did:** Implemented four Playwright tests covering pagination and updated results, opening and closing character details, searching and filtered results, and the 404 page with return to the catalog. Tests run against the production build. All four passed.
- **Options considered:** Inline locators and actions in individual tests or reusable page objects. Criteria were scenario readability and repeated navigation and locators. Also discussed real API requests and controlled HTTP responses after intermittent fetch failures. Reading: `docs/README.md` and Playwright's Page Object Models and Mock APIs guides.
- **Decision & justification:** Use inline tests. Студентка выбрала этот вариант, потому что ей так удобнее. Она хотела проверять через Playwright более широкие пользовательские сценарии и связь между действиями пользователя и изменениями интерфейса. После повторяющихся ошибок внешнего API согласилась перехватывать HTTP-запросы для стабильных и воспроизводимых тестов.
- **Concepts explained:** Browser E2E testing, role-based locators, web-first assertions, and network interception through `page.route()` and `route.fulfill()`.
- **Skills used:** /test-ideas, /log-decision, /e2e-review.
