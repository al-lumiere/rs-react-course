# Decision log — Mini-shop (Task 3)

## 2026-12-24 — State library choice

- **Did:** Compared Redux Toolkit and Zustand and set up the shop store with Zustand.
- **Options considered:** Redux Toolkit and Zustand. Compared how each library updates state, selects data and pairs with the query library in Task 4. Reviewed `docs/state-management.md`.
- **Decision & justification:** Zustand. Студентка уже работала с обеими библиотеками и хотела освежить знания. Обновлять состояние в Zustand ей показалось удобнее.
- **Concepts explained:** Actions, selectors, partial state updates and the library pairings for Task 4 (Redux Toolkit with RTK Query, Zustand with TanStack Query).

## 2026-12-25 — Context vs store

- **Did:** Provided `theme` and `toggleTheme` through `ThemeContext` in `App`. Connected the cart and the header badge to Zustand.
- **Options considered:** Sharing state through Context or subscribing to selected values in Zustand. Compared which components need each update using `docs/context-api.md` and `docs/state-management.md`.
- **Decision & justification:** React Context for the theme and Zustand for the cart. Студентка объяснила, что переключатель темы меняет оформление всего приложения. При изменении корзины обновить нужно список товаров и сумму в корзине, а также счётчик в шапке. Поэтому `Header` и `CartPage` подписаны на `cart`, а `ProductGrid` получает только функцию `addToCart`.
- **Concepts explained:** React updates context consumers when the provider value changes. CSS applies the theme through `data-theme` on `<html>`. With a Zustand selector, changing a quantity alone does not trigger a re-render of `ProductGrid`.
- **Skills used:** /review, /state-review.

## 2026-12-28 — Store shape and cart persistence

- **Did:** Kept `products` and `cart` in one Zustand store. Each cart entry contains `id`, `quantity` and `title`. Only `cart` persists in localStorage.
- **Options considered:** One store or two, repeated entries or one entry per product, and saving the cart alone or together with the catalog. Compared quantity updates, price freshness and how to identify unavailable products.
- **Decision & justification:** One store with one cart entry per product. Студентке удобнее менять и показывать `quantity` напрямую, чем каждый раз считать товары с одинаковым ID. Название помогает узнать товар, если он исчез из каталога. При открытии корзины цены запрашиваются заново, поскольку они могли измениться.
- **Concepts explained:** Derived totals, immutable updates and selective persistence with Zustand's `persist` and `partialize`.
- **Catalog state:** Студентка выбрала параметр `category` в URL для фильтра каталога. Обсудили также локальное состояние и Zustand. Параметр можно прочитать при перезагрузке страницы и передать вместе со ссылкой.
- **Skills used:** /options, /review, /state-review.

## 2026-12-28 — E2E scope and structure

- **Did:** Covered four Playwright scenarios across three files. `catalog.spec.ts` checks adding a product. `cart.spec.ts` checks quantity and total changes, then verifies persistence across navigation and reload in a separate test. `theme.spec.ts` checks theme switching and navigation. All four passed against the production build.
- **Options considered:** Keeping the scenarios in one spec or grouping them by feature. Compared file names and how easily each scenario can be located, using the mentor's Task 2 feedback and the journeys in `docs/TASK.md`.
- **Decision & justification:** Separate specs for the catalog, cart and theme. Студентка учла замечание ментора о названии `example.spec.ts` и разделении тестов по файлам. Для локаторов она выбрала текстовые имена, чтобы сохранить привычный стиль предыдущих тестов.
- **Concepts explained:** Isolated browser contexts, accessible names, disabled controls and the difference between client-side navigation and a full page reload.
- **Navigation and reload:** Студентка выбрала Hash History для Task 3, чтобы исправить перезагрузку корзины без изменений общего деплоя. В адресе `#/cart` маршрут обрабатывает браузер, поэтому при обновлении страницы GitHub Pages получает запрос к корню магазина. К общей настройке публикации студентка планирует вернуться в следующем задании.
