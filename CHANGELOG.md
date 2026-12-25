# Decision log — Mini-shop (Task 3)

## 2026-12-24 — Catalog data and bag interaction

- **Did:** Reviewed the live FakeStore catalog and agreed on the shop interactions for the Figma prototype.
- **Options considered:** FakeStore API or local products.json (docs/TASK.md), API categories or custom filters, immediate navigation or in-place confirmation, wrapping or truncating long titles.
- **Decision & justification:** I want to use FakeStore API because I want to practise requests and use its categories directly to make them easier to work with. Keep the title on one line, hide overflow, and let me add products while browsing. I want to open the cart only through Your bag.
- **Concepts explained:** Shared state, selective subscriptions, persistence, and differences between the API data and the original layout.
- **TODO:** Choose the state library, store structure, persistence, navigation and testing approach.
- **Skills used:** /figma-use, /figma-generate-design

## 2026-12-24 — State library

- **Did:** Compared the same counter update in Zustand and Redux Toolkit and traced how two components can share state.
- **Options considered:** Zustand and Redux Toolkit (docs/state-management.md). Compared update syntax, selectors, testing, persistence and the required Task 4 pairing.
- **Decision & justification:** I chose Zustand. Its approach felt more convenient to me while I was refreshing my memory of both libraries.
- **Concepts explained:** Lifting state, prop drilling, Context subscriptions, selectors, dispatch and set.
- **TODO:** Sketch the store structure and decide which values to derive. The paired library for Task 4 is TanStack Query.

## 2026-12-24 — FORME design handoff

- **Did:** Attached four existing FORME frames to Figma Make for a static visual reference with editable markup and styles.
- **Options considered:** Inspecting the design frames or browsing the markup and CSS in Make. Compared shared and per-component stylesheets for copying individual elements.
- **Decision & justification:** I want each component to have its own CSS file so I can take the markup and styles for that component separately.
- **Concepts explained:** Component-specific styling and shared theme tokens.
- **TODO:** Decide how to structure the React components before implementing the shop.
- **Skills used:** /figma-create-new-file

## 2026-12-24 — CSS Modules in the design reference

- **Did:** Updated the FORME examples in Figma Make and inspected ProductCard markup and scoped styles. Make verified all 11 TSX/CSS Module pairs, type checking, production build and six preview states.
- **Options considered:** Plain HTML classes, JSX className strings and classnames/bind with per-element CSS Modules.
- **Decision & justification:** I want the classNames pattern from my example so I can copy markup and the matching styles for each element separately.
- **Concepts explained:** JSX className selects a CSS class. The classnames/bind helper resolves local names through the imported module.
- **TODO:** Review how the examples will fit the student's React component structure.
