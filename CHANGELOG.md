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
