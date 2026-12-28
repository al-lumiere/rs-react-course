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

## 2026-12-25 — Global styles and typography

- **Did:** Reviewed src/styles/global.css and the entry point against the FORME reference.
- **Options considered:** Local font files with @font-face or Google Fonts. Compared theme-specific variable overrides with light-dark() and color-scheme.
- **Decision & justification:** I want to use global.css and load DM Sans through Google Fonts because that is how I have connected fonts before.
- **Concepts explained:** CSS selector lists, inherited color variables, color-scheme and light-dark().
- **TODO:** Check the rendered font in the browser.

## 2026-12-25 — Light and dark color pairs

- **Did:** The student imported global.css in main.tsx, applied DM Sans from Google Fonts and paired all ten colors with light-dark(). The student confirmed that the page background and text switch together in the browser. Formatting passed for main.tsx and global.css.
- **Options considered:** Pair light and dark values in light-dark() or override variables in separate theme selectors. Compared how much CSS each requires and how the palette is organized.
- **Decision & justification:** I chose light-dark() because I think I'll have less CSS to write.
- **Concepts explained:** Context provides the chosen theme. The active color-scheme determines which color light-dark() uses.
- **TODO:** Decide how to expose the Context value to CSS.
- **Skills used:** /review

## 2026-12-25 — Theme attribute on the document root

- **Did:** The student added light and dark color-scheme rules for data-theme on html and confirmed switching works in the browser. The stylesheet passed the formatting check.
- **Options considered:** Set data-theme on the html element or on a wrapper inside App. Compared inheritance and how React updates each target.
- **Decision & justification:** I chose the html element. The student has yet to explain the reason in her own words.
- **Concepts explained:** CSS inheritance and the difference between setting a JSX attribute and synchronizing the document root with an effect.
- **TODO:** Capture the student's rationale for targeting html and plan the switch.

## 2026-12-25 — Separate ThemeProvider

- **Did:** Discussed where to keep theme state and synchronize it with the document root.
- **Options considered:** Keep state and the effect in App or in a separate ThemeProvider. Compared how much logic remains in App and where related behavior is grouped (docs/context-api.md).
- **Decision & justification:** I want a separate ThemeProvider because I want to keep as little logic as possible in App.
- **Concepts explained:** The component that owns state and the place where it is mounted are separate decisions.
- **TODO:** Define the theme type and Context value, then decide where to mount the provider and how to initialize the theme.

## 2026-12-25 — Theme switch action

- **Did:** Defined the Theme union in discussion and chose the action exposed through Context.
- **Options considered:** Expose toggleTheme, setTheme or both. Compared who selects the next theme and whether consumers need to request a specific value.
- **Decision & justification:** The student chose toggleTheme only. The reason is still open.
- **Concepts explained:** String literal unions and the distinction between a theme value and the object passed through Context.
- **TODO:** Review the student's Context value type and provider implementation.

## 2026-12-25 — Theme provider in App

- **Did:** Revisited the separate ThemeProvider decision after clarifying the role of the header button.
- **Options considered:** Mount a separate ThemeProvider or provide the theme directly in App. Compared what each component would contain.
- **Decision & justification:** I want to provide the theme directly in App. I had expected the separate provider to include the button too, and the wrapper alone looks small to me. This supersedes my earlier choice.
- **Concepts explained:** The provider exposes the theme and its action to descendants. The button consumes them.
- **TODO:** Review the Context definition and how App supplies its value.

## 2026-12-25 — Initial theme

- **Did:** Discussed the initial theme for the first visit.
- **Options considered:** Start with light, start with dark or follow the system preference.
- **Decision & justification:** I want the first visit to always start in light mode. That feels logical to me.
- **Concepts explained:** Initial state, the Context fallback and the difference between a setter and a toggle.
- **TODO:** Check the first paint with the system set to dark.

## 2026-12-25 — Build the header before wiring up the theme

- **Did:** Reviewed the typed light initial state in App and traced a click from the header to the provider.
- **Options considered:** Finish the provider first or build the visible header and switch before connecting them.
- **Decision & justification:** I want to see the header and switch first because it is hard for me to picture how the pieces work together in isolation.
- **Concepts explained:** A child can call a callback defined in its parent. Context gives the child access to that callback.
- **TODO:** Render the header and a static switch, then connect the click and check the theme change.

## 2026-12-25 — Header and theme draft review

- **Did:** Reviewed the student's Header, ThemeToggle and App drafts. TypeScript reported a default import mismatch, an undeclared toggleTheme and an unused setter. Oxlint also flagged the setter.
- **Options considered:** Named and default imports, passing a function and rendering JSX, and declaring a callback type versus defining its implementation.
- **Decision & justification:** The earlier choices of named exports and a toggle action in App are being applied. No new decision was requested during this review.
- **Concepts explained:** Explicit returns in function bodies, JSX elements and scope of the provider value.
- **Follow-up:** The student confirmed the bag mask changes color and applied the same approach to the switch. After combining the base and conditional classes in a single cx call, the student confirmed the switch works and TypeScript passed.
- **TODO:** Format ThemeToggle.tsx with Oxfmt.
- **Skills used:** /review

## 2026-12-28 — Cart item data and navigation

- **Did:** Discussed cart data and the transition between the catalog and the bag before implementation.
- **Options considered:** Product ID and quantity or a product snapshot and quantity. Separate pages or a flyout. Discussed what is available before the catalog loads and how to check navigation (docs/state-management.md and docs/router.md).
- **Decision & justification:** I chose product ID and quantity and separate pages for the catalog and bag. Reasons for both choices are still open.
- **Concepts explained:** The distinction between a product reference and a snapshot, and between an in-app transition and a reload.
- **TODO:** Capture the student's reasons for choosing ID and quantity and separate pages. The loading behavior is recorded below.

## 2026-12-28 — Zustand store structure

- **Did:** Compared how the catalog and cart would supply data to the bag summary.
- **Options considered:** One store with two sections or two stores. Considered price lookup, selective subscriptions, persistence and test isolation (docs/state-management.md, Questions to weigh).
- **Decision & justification:** I chose one Zustand store because it seemed more convenient to me.
- **Concepts explained:** A selector reads part of the state. The cart item references a product by ID.
- **TODO:** Define the store's state and actions.

## 2026-12-28 — Product and cart item types

- **Did:** The student defined Product and CartItem in src/types.ts. Checked the six product fields against FakeStore API product 1. TypeScript and Oxlint passed. Oxfmt flagged src/types.ts.
- **Options considered:** Model only the fields used by the UI or include the nested rating. Reviewed product references versus snapshots and the Zustand TypeScript guide in docs/state-management.md.
- **Decision & justification:** The student used the previously chosen ID and quantity for cart items. Her rationale for this choice is still open.
- **Concepts explained:** A TypeScript type can describe a subset of an API response.
- **TODO:** Model the catalog request lifecycle.
- **Skills used:** /review

## 2026-12-28 — Catalog request status

- **Did:** Discussed distinguishing a pending request, a successful empty response and a failure. The student formatted src/types.ts.
- **Options considered:** One status field or separate loading and error fields. Compared which states can be represented before, during and after the request.
- **Decision & justification:** I chose a status with four values: idle, loading, success and error. My reason for choosing this representation is still open.
- **Concepts explained:** Request status and the number of products returned describe separate things.
- **TODO:** The student defined RequestStatus in src/types.ts. Decide where to coordinate the request.

## 2026-12-28 — Catalog request trigger

- **Did:** Discussed when to start loading products on a direct visit to the bag and on navigation back to the catalog.
- **Options considered:** Trigger loading from App or from individual pages. Compared which components mount on each route and when another request is needed.
- **Decision & justification:** I initially considered starting the request in App. I later chose to recheck prices each time the bag opens because prices may change while I browse.
- **Concepts explained:** The component triggering a request and the function handling its lifecycle can live in different places.
- **TODO:** Catalog trigger resolved below. Decide where the async request logic lives.

## 2026-12-28 — Cart total after a reload

- **Did:** Walked through reopening the bag after the price of two shirts changed from $20 to $25 each.
- **Options considered:** Display the cached total while refreshing, use a cache with an expiration time, or wait for the current prices. Compared what the shopper sees before and after the API responds.
- **Decision & justification:** I want to show that the total is loading and then display $50. Prices can change and I don't want the shopper to expect a different price from the current one.
- **Concepts explained:** A restored cart quantity can be available before current prices arrive.
- **TODO:** Verify the direct visit and navigation scenarios once the bag is implemented.

## 2026-12-28 — Refresh prices on every bag visit

- **Did:** Traced a price change between browsing the catalog and opening the bag without reloading.
- **Options considered:** Request prices only on startup or refresh on every bag visit. Compared the price shown to the shopper when navigating and reloading.
- **Decision & justification:** I want to check prices every time the bag opens because a price can change and the shopper could expect to pay a different amount.
- **Concepts explained:** Request timing is independent of store count. FakeStore cart records contain quantities and product IDs, while product records supply prices.
- **TODO:** Decide how to fetch product prices.

## 2026-12-28 — Bag loading and error feedback

- **Did:** Discussed the bag while waiting for current prices and after a failed request.
- **Options considered:** Loading text or an indicator. A bag error with retry or a visibly unconfirmed cached total.
- **Decision & justification:** I want a general bag error with a retry button. I don't want the shopper to rely on a price that may have changed.
- **Concepts explained:** Failed requests and pending requests are distinct UI states.
- **TODO:** Choose between loading text and a spinner.

## 2026-12-28 — Product card review

- **Did:** The student wrote ProductCard with a text plus. Reviewed the button, price, accessible name and responsive styles. TypeScript passed, lint reported a redundant fragment and Oxfmt flagged both card files.
- **Options considered:** Image or text glyph for the add button. Compared how size, weight, color and alignment apply to the glyph.
- **Decision & justification:** I want a plain text plus because I don't like using an image for this control.
- **Concepts explained:** Font inheritance, grid centering, JSX text and named container queries.
- **TODO:** Check the rendered card in both themes once mounted in the catalog.
- **Skills used:** /review

## 2026-12-28 — Product card follow-up and mobile scope

- **Did:** The student adjusted plus typography and color, removed the extra fragment, corrected the price markup and accessible button label, and removed the mobile rules. TypeScript, lint, the starter unit test and build passed. Formatting flagged five files.
- **Options considered:** Work on responsive styles now or revisit them after the core catalog and bag flows. Compared time left before submission and the features in docs/TASK.md.
- **Decision & justification:** I don't need the mobile styles right now. I want to revisit them at the end if there is time.
- **Concepts explained:** Inherited font families, leftover preview selectors and the list structure around a card.
- **TODO:** Check the heading font, remove unused preview selectors, format the files and replace the starter heading checks when the catalog is mounted.
- **Skills used:** /review

## 2026-12-28 — Category values and list rendering

- **Did:** The student drafted a Category union and plans to render category buttons and product cards with map. TypeScript reported string delimiter errors in src/types.ts:1.
- **Options considered:** Quote a string containing an apostrophe with double quotes or escape the apostrophe. Compared a typed array with deriving a union from a constant list.
- **Decision & justification:** The student wants typed categories to describe the available values more precisely than string. She plans to use map for both lists.
- **Concepts explained:** Literal types are erased at runtime. A filter can represent all products, and a list item needs a stable key.
- **TODO:** Check the category buttons after the grid supplies their data.

## 2026-12-28 — Derive category buttons from loaded products

- **Did:** The student corrected the apostrophes in the category literals and outlined how ProductGrid will supply CategoryBar.
- **Options considered:** Fixed labels, a separate categories request or unique values from loaded products. Discussed what happens to a category without products. Compared a hook, reading products in CategoryBar and passing an array from ProductGrid (docs/state-management.md, Choosing the Right State Management Solution).
- **Decision & justification:** I want to use the products we already loaded, get distinct categories with Set in ProductGrid and pass the resulting array to CategoryBar as props. I want to avoid hardcoding the list.
- **Concepts explained:** Derived data, Set uniqueness and the distinction between the full catalog and the filtered list.
- **TODO:** The student changed Product.category to string. Check that filtering keeps the other category buttons available.

## 2026-12-28 — CategoryBar props review

- **Did:** Reviewed the student's CategoryBar and ProductGrid drafts. TypeScript stopped at the array syntax. Oxlint flagged the missing list key, the tab stop on the list and the unused ProductCard import.
- **Options considered:** Derive categories in ProductGrid, in CategoryBar or in a hook. Compared what information each consumer needs (docs/state-management.md, Choosing the Right State Management Solution).
- **Decision & justification:** I want to keep Set in ProductGrid and pass the array through props because I want CategoryBar to stay simple.
- **Concepts explained:** The props object and its array field have different types. The grid and category bar render lists with different root elements.
- **TODO:** Fix the array type and props access, pass the categories from the grid and check the active filter.
- **Skills used:** /review

## 2026-12-28 — Catalog page starts the request

- **Did:** Compared the student's earlier routing project with the proposed catalog and grid data flow. The student corrected the CategoryBar array type and destructured its props.
- **Options considered:** Trigger loading from App, the catalog page or ProductGrid. Compared direct page entry and the data the list receives (docs/router.md and docs/state-management.md).
- **Decision & justification:** I want the catalog page to start loading and pass the products to the grid because the same separation made sense to me in the routing task.
- **Concepts explained:** The route can initiate loading while the grid renders a typed array. Response shapes differ between APIs.
- **TODO:** Connect ProductGrid to products and select the mechanism for running the request.

## 2026-12-28 — TanStack Router setup

- **Did:** Checked the student's file routes, package.json and Vite setup against the previous routing branch and TanStack's Vite installation guide.
- **Options considered:** React Router, TanStack Router or no router. Discussed separate addresses, navigation, refresh behavior and familiarity with the previous routing task (docs/router.md).
- **Decision & justification:** The student requested TanStack Router for the file routes already started. Her reason for the specific library is still open.
- **Concepts explained:** The runtime router package and the Vite route generator have separate roles.
- **TODO:** Both router packages are installed. Register the Vite plugin, create the root route and confirm the generated route types.

## 2026-12-28 — Route types and grid review

- **Did:** Reproduced TS2345 in both file routes and compared the setup with the student's routing branch. Inspected the category derivation, product keys, heading and list markup. Oxlint reported a missing category key and an extra list tab stop.
- **Options considered:** Reviewed the already selected file-based routing and category derivation against docs/README.md (Router) and the TanStack Vite installation guide.
- **Decision & justification:** The student applied her earlier decision to derive unique category names in ProductGrid and pass the array to CategoryBar to keep the bar simple.
- **Concepts explained:** Generated route types, keys on sibling elements, and JSX expressions versus literal text.
- **Follow-up:** The student registered the Vite plugin and added the root layout. Route generation, TypeScript and lint passed. At /catalog, Chromium showed the starter heading and zero headers. App still renders the starter content and the generated route tree is not mounted.
- **TODO:** Connect the router to the rendered tree and check theme access in the header. Update the starter heading checks when replacing the placeholder.
- **Skills used:** /review

## 2026-12-28 — RouterProvider placement

- **Did:** Traced the provider hierarchy and module imports from App through the root layout and the theme switch.
- **Options considered:** Render RouterProvider inside App or pass it as children from main.tsx. Examined provider scope, router identity across theme changes and import cycles (docs/context-api.md and docs/router.md).
- **Decision & justification:** I chose the first option, rendering RouterProvider inside App under ThemeContext. I am still unsure how to justify the placement.
- **Concepts explained:** The order of providers in the React tree and the direction of module imports are separate concerns.
- **TODO:** Capture the student's reasoning and check direct catalog entry, the header and switching themes after wiring the router.

## 2026-12-28 — Pre-break catalog checkpoint

- **Did:** The student added the route tree, root layout and catalog route, passed categories to CategoryBar and added keys and an item count. TypeScript, lint, harness verification, the starter unit test and build passed. Oxfmt flagged nine files. App still shows the starter content.
- **Options considered:** Preview the grid with local data or wait for the API. Discussed what can be checked before leaving and which tests depend on the placeholder (docs/TASK.md and docs/router.md).
- **Decision & justification:** I want to finish routing and push these changes together because the header was visible in the last commit and is missing from the current page. The API request can wait.
- **Concepts explained:** Generating the route tree and rendering it are separate steps.
- **TODO:** Verify the redirect from /, direct entry to /catalog, one visible header and the theme switch. Review the starter assertions, format and run checks before pushing.
- **Follow-up:** The student mounted RouterProvider under ThemeContext in App. Browser verification confirmed that / redirects to /catalog. Both entry points showed one header, and the switch changed the HTML theme from light to dark. ThemeToggle still imports ThemeContext from App, creating a circular import through the route tree. Discussed sharing one context object from a separate module while keeping theme state in App.
- **Follow-up:** The student moved the context and its types into src/ThemeContext.ts. TypeScript initially reported a stale import from App in ThemeToggle. After the import changed, type checking passed. A fresh browser session on the running development server showed one header at /catalog, both after the redirect and on direct entry.
- **Skills used:** /debug-coach

## 2026-12-28 — Pre-push review of routing, theme and catalog components

- **Did:** Reviewed the tracked and new files. TypeScript, the production build, lint and project integrity checks passed. In the built app, both the redirect from / and direct entry to /catalog showed one header. Switching light → dark → light changed the page background on both visits.
- **Options considered:** Compared the current checks with the previous routing project and the unit and E2E testing sections of docs/README.md. Looked at which UI is stable across routes and which content is temporary.
- **Decision & justification:** The student wants the header and routing working before pushing the changes together. Test scope remains open.
- **Concepts explained:** A synchronous query can run before the router renders its first match. A generated file can be overwritten on the next route change.
- **TODO before commit:** Oxfmt only flagged src/routeTree.gen.ts. Compare .oxfmtrc.json:7 with the ignorePatterns used on routing_al-lumiere. The build imports the generated tree before Vite runs.
- **TODO before push:** src/App.test.tsx:9 queries the removed Mini-shop heading immediately after render. The first DOM snapshot is empty. Both pnpm test and pnpm coverage failed, so coverage percentages are still unknown. The Playwright assertion at e2e/example.spec.ts:8 waits for the same removed heading and timed out (docs/TASK.md, features 8 and 9).
- **Catalog follow-up:** src/routes/catalog.tsx:10 still shows temporary content. ProductGrid.tsx:26 passes an empty add handler. CategoryBar.tsx:14–21 has static pressed states and no handlers. CategoryBar.module.css:23 requires a disabled button for the selected style. Header.module.css:31 also limits the bag layout to the disabled state, so enabling the button would remove its styling (docs/TASK.md, features 3 and 4).
- **Cleanup:** ProductGrid.module.css:5 and :30 still reference the design preview and an unloaded font family. Header.tsx:18 references an undefined empty-count class. The JSX braces around ThemeToggle and CategoryBar are redundant.
- **Skills used:** /review
- **Follow-up:** The student replaced the obsolete heading query in App.test.tsx with a visibility check for the Switch theme button. The role and name match the markup. Vitest reported that toBeVisible received a Promise because findByRole had not been awaited. Compared the assertion with the student's previous routing test. Oxfmt still flagged App.test.tsx and routeTree.gen.ts because the new ignore pattern has a leading dot absent from the generated filename.

## 2026-12-28 — Router and catalog component checkpoint

- **Did:** The student corrected the formatter pattern, awaited the theme button in Vitest, updated the Playwright assertion and cleaned up the catalog and header styles. The build, lint, formatting, Vitest and Playwright passed. Both smoke tests check that the theme button is visible.
- **Options considered:** The starter heading was removed. The student tried the button's accessible name as a check for the shared header after navigation (docs/README.md, unit and E2E testing).
- **Decision & justification:** The student chose to save the routing and component work together now to leave time for the rest of the shop. The full set of user journeys remains open.
- **Concepts explained:** Passing the current tests and meeting the coverage thresholds are separate checks.
- **TODO:** Coverage is below the configured thresholds for statements (63.15%), lines (66.66%) and functions (47.61%). ProductGrid, ProductCard and CategoryBar are still untested. Connect the catalog page to the store, cover the catalog and theme behavior, and update the test titles that still refer to the starting heading.

## 2026-12-28 — Initial shop store

- **Did:** The student created useShopStore with typed product and cart arrays and an initial idle request status. The products API module is still empty.
- **Options considered:** An async Zustand action or a custom React hook could coordinate loading. Compared when the catalog and bag refresh data and whether the loading sequence needs to run outside React (docs/state-management.md, Zustand Path).
- **Decision & justification:** The student implemented her earlier choice of one store because she found it more convenient. The location of the request logic is still open.
- **Concepts explained:** In either approach, the page can trigger loading and the same API function can fetch the data. The difference is who coordinates changes to products and status.
- **TODO:** Choose where to manage the request lifecycle and connect the catalog to ProductGrid.

## 2026-12-28 — Product loading in Zustand

- **Did:** Agreed on where the catalog request will be coordinated. The store currently contains the initial state only.
- **Options considered:** An async action in useShopStore or a separate React hook. Compared how each would call the API and update the shared request status (docs/state-management.md, Zustand Path).
- **Decision & justification:** I chose an async action in the store because it can already handle this work. I see no reason to add a hook just to repeat it.
- **Concepts explained:** Zustand allows an action to await a request and update state with set. The action defines what happens during loading, on success and on failure.
- **TODO:** Fetch the product list in the API module, add the async action and call it from CatalogPage. Pass the loaded products to ProductGrid.

## 2026-12-28 — Product request review

- **Did:** Reviewed the student's fetchProducts draft. TypeScript and Oxlint reported a syntax error at src/api/products.ts:14. The 404 branch currently returns an empty array before the HTTP error check.
- **Options considered:** Compared the placement of the return type with the student's earlier fetchCharacters signature. Traced how an empty result and a rejected request would affect the catalog status.
- **Decision & justification:** The student is using the previously chosen FakeStore API to practise requests with real product data. Handling a 404 as an empty list is still under review.
- **Concepts explained:** An async function declares its Promise return type on the function signature. Awaiting the function yields its resolved value. A type annotation alone does not validate JSON at runtime.
- **TODO:** Correct the annotation, review how the store should interpret a missing resource and rerun the type check.
- **Skills used:** /review

## 2026-12-28 — Catalog HTTP errors

- **Did:** The student corrected the return type of fetchProducts and removed the special case that returned an empty array on HTTP 404.
- **Options considered:** Treat a 404 as an empty list or let it follow the common HTTP error path. Compared what the catalog could tell the shopper in each case.
- **Decision & justification:** I removed the separate 404 check because the existing response.ok check already covers it. I want to handle it like other HTTP errors.
- **Concepts explained:** A successful response with an empty array means the catalog is empty. A 404 makes fetchProducts throw, so the store can report a failed request.
- **TODO:** Finish the asynchronous loadProducts action and update the request status on success and failure.
- **Follow-up:** The student added loadProducts and a nullable error message. Loading clears the old error and success stores the products. TypeScript flagged the undeclared message in the catch block, and Oxlint flagged the unused err. Discussed checking whether a caught value is an Error before reading its message and handling other thrown values. Oxfmt flagged the store and the products API module.
- **Verification:** The student now checks err instanceof Error and uses a fallback message for other thrown values. TypeScript, Oxlint and Oxfmt passed. CatalogPage still shows the placeholder, so the request has yet to be verified through the UI.
- **Skills used:** /review
- **Catalog follow-up:** The student connected CatalogPage to the store with separate selectors, called loadProducts from an effect and passed products to ProductGrid. Discussed how the request status distinguishes a pending or failed first request from a successful empty catalog, and how the error field supplies the message. The page still renders the grid unconditionally.

## 2026-12-28 — Catalog states, retry and visual review

- **Did:** The student added separate loading, error and empty states. The browser displayed 20 products from FakeStore. Blocking the request in the browser showed the error. After unblocking it, Try again loaded all 20 products without a page refresh. TypeScript, Oxlint and the existing unit test passed. Oxfmt flagged src/routes/catalog.tsx.
- **Options considered:** Compared the live page with the FORME shop frame and the existing Preview and EmptyBag styles in Figma Make. The grid spanned 1440 px while the header occupied 1200 px. The mockup has no dedicated catalog request states.
- **Decision & justification:** The student reused loadProducts for retry and chose a separate catalog CSS Module, consistent with her earlier preference to keep styles easy to copy by component.
- **Concepts explained:** Each early return renders its own markup. A wrapper in the successful branch cannot style the other branches. The reference's disabled button selector does not match the enabled retry button.
- **TODO:** Apply the shared content width and style each request state. Check the empty response in the browser and review overlapping requests observed in development.
- **Skills used:** /review, /figma-design-to-code
- **Follow-up:** The student added the catalog CSS Module and bound its classes with classnames/bind. Loading and empty messages each use both state and message styles. The error branch uses a div to group the message and retry button because a React fragment has no DOM element to style. The store and request logic are unchanged.

## 2026-12-28 — Catalog spacing and filter label review

- **Did:** Reviewed the catalog and compared two temporary browser previews. No application files were changed during this review. TypeScript, lint, build, Vitest and Playwright passed. Oxfmt flagged ProductGrid.module.css and catalog.module.css. Coverage was 73.52% for statements and 73.77% for lines.
- **Options considered:** Compared lowercase labels with an initial capital, row and column gaps of 48/36 px and 60/48 px, and two sizes of the text plus in the existing 48 px button.
- **Decision & justification:** The student wants more space because adjacent cards look crowded. She previously chose a text plus and is considering the filter label casing. The exact styling is still open.
- **Concepts explained:** Changing the first letter in CSS preserves the original category used for comparisons. The font's line box and the visible plus can have different centers.
- **TODO:** Choose spacing and type size, connect the category and bag actions, format the two stylesheets and expand test coverage (docs/TASK.md, features 3 and 8).
- **Skills used:** /review
- **Follow-up:** The student chose 60 px between rows and 48 px between columns because the cards looked crowded. She set the text plus to 40 px with weight 300 and kept the filter labels lowercase for consistency with the API categories.

**2026-12-28 — Note:** The student edited the catalog styling entry in CHANGELOG.md directly. The assistant had applied the existing CSS classes in catalog.tsx.

## 2026-12-28 — Repeated additions to the bag

- **Did:** Defined what should happen when the same product is added more than once. The existing CartItem type already has id and quantity.
- **Options considered:** Append a row per click or keep one row per product ID. Considered quantity changes, removal and totals (docs/TASK.md, features 3 and 4).
- **Decision & justification:** I chose one row per product ID. With a separate row for each click, I would have to count matching IDs and would have no use for quantity. Updating quantity lets the cart item display it directly.
- **Concepts explained:** The number of distinct products can differ from the sum of their quantities.
- **TODO:** Connect addToCart to the product cards and verify that repeated clicks update the same row.

## 2026-12-28 — Your bag counter

- **Did:** Defined the expected badge value for a bag with three backpacks and two shirts.
- **Options considered:** Show the number of distinct products (2) or the total number of units (5), as discussed for the cart summary in docs/TASK.md, feature 4.
- **Decision & justification:** I want the badge to show 5 because it should count every unit in the bag, including repeated purchases of the same product.
- **Concepts explained:** Each cart row displays its own quantity. The badge sums quantities across rows.
- **TODO:** Use the same total for the visible count and its accessible label. Check that an empty bag shows zero.
- **Follow-up:** The student connected the product card click to addToCart and used the sum of quantities for the badge and its accessible label. She confirmed that the counter works. TypeScript and lint passed. Oxfmt flagged src/store/useShopStore.ts.

## 2026-12-28 — Cart quantity action review

- **Did:** Reviewed the student's increaseQuantity and decreaseQuantity drafts. Verified that the Your bag link points to the registered /cart route. The page is still empty.
- **Options considered:** Return a partial state object explicitly from a block or implicitly from an arrow expression. See the Zustand updating state guide linked in docs/state-management.md. At one unit, the minus control could remove the item or stop at one with a separate removal control.
- **Decision & justification:** I chose one row per product ID so I can display its quantity directly without counting duplicate rows. The behavior at one unit is still open.
- **Concepts explained:** The action can return void while its set callback returns the updated cart. Mapping by ID preserves the other rows.
- **TODO:** Fix the updater returns and closing brackets, decide how to handle the last unit, then connect the controls and verify the header count. TypeScript and lint currently report syntax errors in src/store/useShopStore.ts.
- **Skills used:** /state-review

## 2026-12-28 — Separate removal from quantity changes

- **Did:** The student fixed the returns and closing brackets in both quantity actions and chose a separate Remove control.
- **Options considered:** Remove the last unit with minus or disable minus at the lower limit. Feature 3 in docs/TASK.md requires quantity changes and removal without specifying a minimum.
- **Decision & justification:** I want minus to stop at one unit because the design already has a separate Remove button.
- **Concepts explained:** Checking the current quantity at zero allows a change from one to zero. Checking at one prevents that change.
- **TODO:** Prevent decreaseQuantity from going below one, disable minus at one and connect the separate Remove button.
- **Follow-up:** The student added the minimum quantity check and implemented removeFromCart using filter. Direct store checks confirmed that minus stops at one, an unknown ID preserves the cart contents, removing a product removes all its units, and removing the last item leaves an empty cart. The original rows remained unchanged. The UI controls are still pending.
- **Checks:** TypeScript and the existing unit test passed. Oxlint warned about the store function length. Oxfmt flagged src/store/useShopStore.ts.
- **Skills used:** /state-review
- **Follow-up:** The student introduced MIN_QUANTITY for the lower limit and formatted the store. TypeScript and formatting now pass. Oxlint still reports a function length warning.

## 2026-12-28 — Cart item props

- **Did:** Defined what CartPage passes to each CartItem.
- **Options considered:** Match products by ID in CartPage or look them up inside each CartItem. Compared which component reads from the store.
- **Decision & justification:** I want CartPage to prepare the data so CartItem only displays one row and calls the handlers it receives through props.
- **Concepts explained:** A callback can capture the row’s ID in CartPage.
- **TODO:** Replace the array props with one product, its quantity and three callbacks. Connect the row to CartPage.
- **Skills used:** /log-decision
- **Follow-up:** The student implemented CartItem with one product, its quantity and the three callbacks. Reviewed the row and its CSS module. The class names match, and TypeScript passed. CartItem is not mounted on the cart route yet.
- **Review findings:** Oxlint flagged the quantity group markup and a redundant boolean ternary. The group has no accessible name, and the Remove labels do not identify their products. The CSS uses a font family that differs from the loaded DM Sans family and lacks a distinct disabled style. Both files need formatting.
- **Skills used:** /review, /a11y-review
- **Follow-up:** The student switched to a fieldset, simplified the disabled condition and removed the incorrect font family. TypeScript, lint and the existing unit test passed. The two accessible labels still contain a literal placeholder. The disabled minus retains a pointer cursor, and the line and unit prices use different formats. CartItem.tsx and routes/cart.tsx need formatting. The row is ready to connect to CartPage for a visual check.
- **Skills used:** /review, /a11y-review
- **Follow-up:** The student connected the CartPage selectors and added loading, retry and empty states. Reviewed how map visits each entry and find looks up one matching record by ID. A missing match returns undefined. Rendering the list is still pending.
- **Skills used:** /explain
- **Follow-up:** The student mapped cart rows to CartItem and wired all three callbacks. TypeScript reported TS2322 on the product prop. The IDs are both numbers, but find can return undefined and CartItem expects a Product. The missing-product case is still open.
- **Skills used:** /debug-coach
- **Follow-up:** The student added an early return for a missing product and proposed showing an unavailable message. The current empty fragment renders no message. Discussed a keyed list item and the option to remove that row using the stored ID.

## 2026-12-28 — Identifying unavailable items

- **Did:** The student added a message for an unavailable product and noticed that it does not identify the affected item.
- **Options considered:** Keep the title with each cart row or in a separate lookup by product ID. Consider what survives a page reload and how to handle a renamed product (docs/TASK.md, features 3 and 7).
- **Decision & justification:** Deferred by student — a title would help identify the unavailable item, but I prefer to keep just the ID and quantity for now.
- **Concepts explained:** The title is available when the shopper adds the product. If a later catalog response omits it, the stored ID alone cannot recover the title.
- **TODO:** Revisit the fallback title when planning localStorage persistence. The unavailable row still needs a way to remove the item by ID.
- **Skills used:** /options

## 2026-12-28 — Title and image for unavailable items

- **Did:** Checked where the store creates new cart rows and how quantity updates preserve existing fields. The student revisited the previous decision after asking how much work the change would take.
- **Options considered:** Keep addToCart(id) and look up the product in state.products, or pass the product from ProductGrid. Compared the affected files and where the product is available when adding an item (docs/TASK.md, feature 3).
- **Decision & justification:** I want to save the title and image if the change is small, so the shopper can identify an unavailable item.
- **Concepts explained:** A type describes the row. The action must populate the fields when creating it. The image field holds a URL, and prices still come from the current catalog.
- **TODO:** Choose where to get the two fields, populate them on first add and display them alongside Remove if the product disappears.
- **Skills used:** /options

## 2026-12-28 — Product lookup in addToCart

- **Did:** The student added title and image to the CartItem type.
- **Options considered:** Look up the product in the store or pass it from ProductGrid.
- **Decision & justification:** I chose to keep addToCart(id) and look up the product in the store. I wanted a small change so shoppers can identify unavailable items.
- **Concepts explained:** Each new cart row must include both required fields.
- **TODO:** Handle a missing product and copy the title and image when creating a row.
- **Skills used:** /log-decision
- **Follow-up:** The student added the product lookup in addToCart. Reviewed why using the store as a fallback value does not exit the updater and why property access expressions need explicit keys in an object literal. The syntax error in the new row blocked TypeScript, lint, formatting and the test run. The unavailable row still shows only a generic message.
- **Skills used:** /state-review

## 2026-12-28 — Keep only the title for unavailable items

- **Did:** The student removed image from CartItem. Each cart row now requires id, quantity and title. Product still includes image.
- **Options considered:** Keep the title alone or keep both the title and image URL to identify unavailable products.
- **Decision & justification:** I decided to keep only the title because the server might also remove the image.
- **Concepts explained:** A stored URL still depends on the server hosting the file. A stored title remains readable when a product disappears from the catalog.
- **TODO:** Handle a missing lookup in addToCart, assign the title when creating a row and show the saved title with Remove when a product becomes unavailable.
- **Follow-up:** The student added the missing-product guard, saved the title and displayed it in the unavailable row. A direct store check confirmed that an unknown ID leaves the state unchanged, a second add raises the quantity to two, the title survives an empty catalog and removal by ID works. The unavailable row still has no Remove button.
- **Checks:** TypeScript and the existing unit test passed. Oxlint reported two function length warnings. Oxfmt flagged cart.tsx and CartItem.module.css.
- **Skills used:** /state-review
- **Follow-up:** The student added a Remove button with the saved title in its accessible name. Its click handler passes the stored ID to removeFromCart. The button uses a class defined in CartItem.module.css, while the route binds cart.module.css. TypeScript, formatting and the existing unit test passed. Oxlint passed with two function length warnings. The existing test does not cover the unavailable row.
- **Skills used:** /review

## 2026-12-28 — Cart styles from FORME

- **Did:** Compared the student's existing cart markup with the light, dark and empty cart frames in Figma. The student requested a styling pass on the two CSS Modules and their class bindings.
- **Options considered:** Keep the bag naming from the design or match the cart naming in the project. Reviewed the local scope of CSS Modules and the earlier decision to separate styles by component.
- **Decision & justification:** I want cart class names to match CartItem and the cart page. Keep the styles separate so I can work with each component individually.
- **Concepts explained:** A class bound to the page stylesheet must be available in that module, even if another component has a button with the same name.
- **TODO:** Align the existing cart elements with the reference and check the style bindings without changing shop behavior.
- **Skills used:** /figma-design-to-code
- **Follow-up:** The two cart-related header classes were renamed as well. The empty state uses the 68 px Figma icon as a mask. Loading, retry and unavailable states follow the existing shop styles. Text, handlers and store logic stayed unchanged.
- **Checks:** Build, formatting and the existing unit test passed. Lint passed with the existing function length warnings. An isolated Playwright Chromium session displayed the production build at 1320 × 920 using live FakeStore data. The list measured 736 px across, each row 184 px tall and photos 144 × 144 px. Verified the populated and empty views in both themes. Simulated a slow request, a 503 and a missing item. Retry restored the list and removing the unavailable item changed the count from three to two.

**2026-12-28 — Note:** The student edited the previous styling entry directly. The sentence describing the assistant's CSS Module and class binding changes was removed.

## 2026-12-28 — Cart summary review

- **Did:** Reviewed the student's CartSummary markup, props and CSS alongside CartPage. The component currently expects one product and quantity. TypeScript reports missing props at the call site after the list.
- **Options considered:** Derive the count and amount in CartPage or pass the rows and their current prices to CartSummary. Discussed what the summary needs to display and how to handle products missing from the latest response (docs/TASK.md, feature 4).
- **Decision & justification:** I want the count to include repeated units and the amount to reflect current prices. How to count unavailable items is still open.
- **Concepts explained:** A reduction accumulates values across rows. A line amount uses the unit price times the quantity. Formatting a number for display produces a string.
- **TODO:** Connect the summary props, check the missing-product case, align the two columns and review the link styles. The existing unit test passed. Formatting flagged the summary files and cart route.
- **Skills used:** /review, /explain
- **Follow-up:** The student changed CartSummary to accept two numbers and summed the unit count in CartPage. TypeScript flagged out-of-scope product and quantity references and an empty totalPrice prop. Discussed a running numeric sum in a loop and formatting only at display time. The price calculation is still open.
- **Skills used:** /debug-coach
- **Follow-up:** The student connected both numeric props, calculated the current price of available rows in CartPage and formatted the amount in CartSummary. She added a Continue shopping link to the empty cart and requested help with the layout.

## 2026-12-28 — Empty cart and summary styles

- **Did:** Compared the empty state and the order summary with the existing FORME frames. The empty state class appeared on both the wrapper and its paragraph.
- **Options considered:** Style the message and link separately or apply one style to the whole empty state. Reviewed how the wrapper, text and link inherit styles within a CSS Module.
- **Decision & justification:** I want the link to fit the empty cart layout and the summary to sit alongside the cart items as in the design. Keep the component styles in separate modules.
- **Concepts explained:** A repeated class applies its pseudo-element and margins to both elements. The parent controls the placement of the list and summary.
- **TODO:** Check both links, the empty state and the summary in the browser.
- **Follow-up:** The student added the cart heading and quantity. At her request the assistant adjusted the empty state classes, page layout and summary styles, added the arrow asset from the FORME frame and formatted the two TSX files. The cart calculation and store were unchanged.
- **Checks:** Build, lint, formatting and the existing unit test passed, with two function length warnings. In isolated Chromium both Continue shopping links opened the catalog. Removing the last row showed a single icon and a centered link. Increasing and decreasing the first quantity changed the total from $154.55 to $264.50 and back. The summary measured 402 × 270 px at a 1320 px viewport.
- **Open issues:** A simulated 503 showed the error screen for an empty cart. An unavailable unit still counted toward Items while the total included only available units. Review both behaviors separately from styling.

## 2026-12-28 — Available units in Order summary

- **Did:** Reviewed how the page calculates Items and Total when the refreshed catalog omits a product.
- **Options considered:** Count every unit in the bag or count only the units included in the price (docs/TASK.md, feature 4).
- **Decision & justification:** I want Items to count only the units included in Total. With two available shirts and one unavailable backpack, Items should show 2.
- **Concepts explained:** A successful response missing a product differs from a failed request. The store already knows whether the cart is empty. The order of the page's returns controls which state appears, while the effect controls whether a request runs.
- **TODO:** Update the summary count. Keep the empty-cart request behavior open for discussion.
- **Skills used:** /options
- **Follow-up:** The student now increments both the unit count and the amount inside the same product lookup check.

## 2026-12-28 — Empty cart and failed price lookup

- **Did:** Reviewed the existing empty and error screens and the order in which CartPage checks them.
- **Options considered:** Give the cart contents or the catalog request status priority when the cart is empty. Discussed the separate question of whether to request prices when there are no rows.
- **Decision & justification:** I want separate screens because having no items in my cart and a server error are different situations.
- **Concepts explained:** An empty cart has no stored rows. A failed request leaves the rows in place. A cart can also contain unavailable items even when the summary counts zero units.
- **TODO:** Review the order of the page's early returns and whether the empty cart should trigger a price request.
- **Follow-up:** The student moved the empty-cart check above the request status checks. In Chromium with simulated API responses, an empty cart stayed on the empty screen during a 503. With items in the cart, the same error showed Try again. Retrying with a new price and a missing product gave 2 units at $25 each and a $50 total. The missing product remained removable. Removing the last row returned to the empty screen.
- **Checks:** Build, formatting, the existing unit test and the Playwright smoke test passed. Lint reported two function length warnings. Statement coverage was 38.41% against the 80% threshold.
- **Open issues:** Reloading cleared the cart. The empty screen still requested products. The header counted all stored units while the page heading counted only available units. The two smoke tests only check for the theme button.
- **Skills used:** /state-review

## 2026-12-28 — Bag counters and order summary

- **Did:** Compared the header and page heading with the order summary when a product is unavailable.
- **Options considered:** Count all units or only available units in both bag counters. Considered what remains in the cart until removal.
- **Decision & justification:** I want both bag counters to include all units because unavailable items stay in my cart until I remove them. Only available units count toward Items and Total.
- **Concepts explained:** Two units available and one unavailable means 3 in both bag counters and 2 in the summary.
- **TODO:** Update the cart heading and check both counters after removing an unavailable item.

## 2026-12-28 — Persist only the cart

- **Did:** Reviewed which store fields should survive a reload.
- **Options considered:** Manual localStorage reads and writes or Zustand persist with partialize. Considered fresh prices, availability and request state (docs/TASK.md, feature 7).
- **Decision & justification:** I chose persist because Zustand already handles saving and restoring data. I only want to save cart. I want fresh prices and availability and have no use for the previous request's status or error.
- **Concepts explained:** Restoring store data does not control when loadProducts runs. The page effect still requests the catalog.
- **TODO:** Add persist and verify the saved fields and quantities after a reload.
- **Follow-up:** Verified in Chromium with simulated product data. Both bag counters showed 3 while the summary counted 2 available units. A reload refreshed the price and removing the unavailable item brought both counters to 2. The current persist settings write products, cart, status and error to sessionStorage. The localStorage key was missing. The planned cart-only persistence is still open.
- **Verified:** The student switched to the default localStorage and added partialize. In Chromium, only cart was present in the saved state. Quantities survived a reload and the summary used the updated price. Removing an unavailable product also updated the saved cart.
