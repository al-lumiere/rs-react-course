# Decision log — Weather Dashboard (Task 1)

> **2026-12-11 — Note:** The student clarified that she writes the application and makes commits herself after requesting implementation of the full plan. Continued with coaching.

## 2026-12-11 — Inline search results

- **Did:** The student refined the Figma prototype to show an Add City action in each result row.
- **Options considered:** Inline rows under the search form and a modal result. Compared how each would show the result and let the user add a city.
- **Decision & justification:** Use horizontal rows so the results look like the rows in an ordinary search.
- **Concepts explained:** Add City saves a particular result. Added confirms that the city is already in the saved list.
- **TODO:** Render the result area in React.
- **Skills used:** /options, /log-decision

## 2026-12-11 — Search component boundary

- **Did:** Defined the structure of the first static screen after the global-styles commit.
- **Options considered:** Place the form and results side by side in the component tree, or let Search render both. Compared where loading, errors, and saved status would appear. Reading in docs/TASK.md, Features 2–4.
- **Decision & justification:** Variant A. «Я бы хотела выдачу отделить в отдельный компонент».
- **Concepts explained:** App composes the form and results as separate blocks.
- **TODO:** The student will create the static Search form and its sibling results area.
- **Skills used:** /options, /log-decision

## 2026-12-11 — Separate Header and Footer

- **Did:** Defined the structure of the first static page shell.
- **Options considered:** Keep the header and footer markup in App or extract Header and Footer. Compared readability and how each section would be edited.
- **Decision & justification:** Use separate Header and Footer components. «Декомпозиция компонентов. Каждый компонент отвечает только за себя, его удобнее править. Повышается читабельность кода».
- **Concepts explained:** App assembles the page, while Header and Footer each own their section’s markup.
- **TODO:** Render Header, the main heading, and Footer in App.
- **Skills used:** /log-decision

## 2026-12-11 — Organize components by feature

- **Did:** Chose an initial folder layout for Weather Dashboard.
- **Options considered:** Keep components in one folder or group search and saved cities by feature.
- **Decision & justification:** Variant B. «Чтобы сразу было видно, что какие-то компоненты у нас именно вот просто компоненты UI-ные. А какие-то это прям фичи».
- **Concepts explained:** Features group a user scenario. Shared UI holds presentation elements used in more than one place.
- **TODO:** Place Header and Footer in components and add feature folders as their components are built.
- **Skills used:** /options, /log-decision

## 2026-12-11 — Shared page width in App

- **Did:** Chose where to set the page-wide content limit and side gutters.
- **Options considered:** A shared container in App or separate width limits per section, as in the Figma prototype.
- **Decision & justification:** Set the shared width in App. The student wants visible side space and a page that looks close to the Figma mockup.
- **Concepts explained:** Max-width caps the content width, and side padding provides space at the viewport edges.
- **TODO:** Connect the shared page layout and check it at narrow and wide viewport widths.
- **Skills used:** /debug-coach, /log-decision

## 2026-12-11 — Degree brand in the header

- **Did:** The student replaced the brand link with a static div.
- **Options considered:** A static brand label, navigation to the dashboard, or a labeled external link.
- **Decision & justification:** Display Degree as a static brand label. The student described the previous link’s destination as unclear.
- **Concepts explained:** A link’s name or context communicates its destination. A static label identifies the product.
- **TODO:** Finish the static page shell and align the starter test with the visible heading.
- **Skills used:** /options, /log-decision

## 2026-12-11 — Search form and results

- **Did:** Defined what `SearchInput` and `CitySearch` render.
- **Options considered:** Extract the city field, write the whole form in `CitySearch`, or put the whole form in `SearchInput`. Compared where to place the label, city field, units selector, and submit button. Reading in `docs/TASK.md`, Feature 2, and `docs/hooks.md`, Basic Hooks.
- **Decision & justification:** `SearchInput` renders the city label and field, units selector, and submit button. «Для меня вот это вот всё — это один единый компонент». `CitySearch` renders `SearchInput` and `SearchResults`.
- **Concepts explained:** A controlled field displays its value from React state. The form handles submissions from the button or the Enter key.
- **TODO:** Decide where the form values should live.
- **Skills used:** /options, /log-decision

## 2026-12-11 — City input state

- **Did:** Chose where the city text lives while the user edits the form.
- **Options considered:** Keep the draft text in `SearchInput` or lift it to `CitySearch`. Compared which components need the current text before submit. Reading in `docs/hooks.md`, Basic Hooks.
- **Decision & justification:** Keep the city text in `SearchInput`. The student said the current text «до отправки не нужен больше никому» and explained that `SearchResults` updates after the response arrives.
- **Concepts explained:** The text currently in the field and the city used for a submitted search can differ.
- **TODO:** Connect the city field to local `useState`.
- **Skills used:** /options, /log-decision

## 2026-12-11 — Search form props

- **Did:** Defined what the search form sends on submit and what it receives during a request.
- **Options considered:** Pass the browser submit event or pass the city text and selected units. Compared what `CitySearch` needs to start a search. Reading in `docs/TASK.md`, Feature 3.
- **Decision & justification:** `SearchInput` sends the city text and selected units to `CitySearch` when the form is submitted. It receives `loading` from `CitySearch`, as the student explained, «потому что нам нужно кнопку деактивировать».
- **Concepts explained:** The form submit event and the callback that receives search values serve different roles.
- **TODO:** Type the form props and connect the submit handler.
- **Skills used:** /explain, /log-decision

## 2026-12-11 — Search form units

- **Did:** The student typed the form state and callback with `Unit` (`C` or `F`) and added the shared `Units` type in `src/types.ts`.
- **Options considered:** Keep `C` and `F` in the form and convert on submit, or store `metric` and `imperial` directly in the form. Compared which values `CitySearch` would receive. Reading in `docs/TASK.md`, Features 2 and 4.
- **Decision & justification:** Pass `C` or `F` from `SearchInput` and convert it in `CitySearch`. The student explained, «вот именно в search input нам нужен просто либо C, либо F».
- **Concepts explained:** The values submitted by the form can differ from the units used by the request and saved locations.
- **TODO:** Connect `SearchInput` in `CitySearch` and convert the selected unit before using it for a search.
- **Skills used:** /review, /log-decision

## 2026-12-12 — Search button shadow

- **Did:** The student kept the Search button border and moved its shadow to hover.
- **Options considered:** A flat gradient, a soft outer shadow at rest, and a shadow on hover.
- **Decision & justification:** Keep the border and show the shadow on hover. The student wanted to simplify the appearance, «чтобы она не была такой грязной».
- **Concepts explained:** The hover rule can add a shadow independently of the base button style.
- **TODO:** Try a lighter focus border for the form and check it with the keyboard.
- **Skills used:** /debug-coach, /log-decision

## 2026-12-12 — Shared button focus

- **Did:** Started a global focus rule for buttons.
- **Options considered:** Use the browser outline, style the search buttons locally, or share one focus rule across buttons.
- **Decision & justification:** Use a global `button:focus-visible` outline. The student described the browser outline as «синий толстый» and chose a shared rule.
- **Concepts explained:** `:focus-visible` controls when the ring appears. `outline-offset` adds space between the ring and the button.
- **TODO:** Check the focus ring by tabbing through the search controls.
- **Skills used:** /log-decision

## 2026-12-12 — Start testing the search form

- **Did:** Chose when to add the first search tests.
- **Options considered:** Test the current form or wait for the complete search flow. Compared which behavior is already available and when CI checks coverage. Reading in `docs/README.md`, Testing strategy.
- **Decision & justification:** Start testing the form now after working through the other form changes. The student said, «давай начнем делать тесты даже сейчас».
- **Concepts explained:** A form test can observe the values submitted to a callback.
- **TODO:** Choose the first behavior to check and write the test.
- **Skills used:** /options, /log-decision

## 2026-12-12 — Search form test results

The student added four `SearchInput` tests covering submission with Search and Enter, blank or whitespace-only input, and the disabled Search button during loading. All five project tests passed locally. Statement coverage reached 92.3%, and all configured coverage thresholds passed.

## 2026-12-12 — Search result row

- **Did:** Created files for `SearchResult` and its tests.
- **Options considered:** Keep a separate `SearchResults` list component or render one `SearchResult` per entry in `CitySearch`. Reading in `docs/TASK.md`, Features 2–4.
- **Decision & justification:** Use `SearchResult` for «одна строка». The student wants `CitySearch` to render `SearchInput` alongside an «array из search result».
- **Concepts explained:** The parent renders a row for each result using stable keys. Each row displays one location and exposes its Add City action.
- **TODO:** Define the row props and decide where to format the temperature.
- **Skills used:** /composition-review, /log-decision

## 2026-12-12 — Temperature label in search results

- **Did:** Defined what `CitySearch` passes to `SearchResult` for temperature.
- **Options considered:** Pass `tempC` and units for the row to format, or prepare the temperature label in `CitySearch`. Reading in `docs/TASK.md`, Features 2 and 4.
- **Decision & justification:** Prepare the label in `CitySearch` and pass it as text. The student wants the row to «просто отображать» and `CitySearch` to handle the transformations.
- **Concepts explained:** The displayed temperature label and the original Celsius value used for saving have separate roles.
- **TODO:** Define the row props and render the label and Add City action.
- **Skills used:** /options, /log-decision

## 2026-12-12 — Temperature colors in search results

- **Did:** Reviewed the result rows in the Figma screenshot.
- **Options considered:** Use one style for all rows or vary the style with temperature.
- **Decision & justification:** Use temperature-dependent row styles to follow the prototype. The student wants each row to be styled «в зависимости от температуры».
- **Concepts explained:** `CitySearch` can derive a style variant from the numeric temperature and pass it to `SearchResult` with the display label.
- **TODO:** Define the temperature ranges and add the row style variants.
- **Skills used:** /log-decision

## 2026-12-12 — Separate temperature props

- **Did:** Defined separate props for the displayed number, unit, and background variant.
- **Options considered:** Pass a formatted label or pass the displayed number and unit separately. Compared the rendering in Figma Make with the row component.
- **Decision & justification:** Pass the number, unit, and background variant separately. The student chose to display the number and unit separately «как и у них там было» in the prototype.
- **Concepts explained:** `CitySearch` prepares the display number and chooses the background from the original Celsius value. `SearchResult` displays the values it receives.
- **TODO:** Wire `CitySearch` to supply these props for each result.
- **Skills used:** /figma-design-to-code, /log-decision

## 2026-12-12 — Shared display unit

- **Did:** Defined a shared unit type for the search form and result row.
- **Options considered:** Keep `Unit` in `SearchInput` or export it from `src/types.ts` for both components.
- **Decision & justification:** Export `Unit` from `src/types.ts` because both `SearchInput` and `SearchResult` use `C` and `F`.
- **Concepts explained:** `Unit` represents the displayed temperature symbol. `Units` represents the `metric` or `imperial` setting used for saved cities.
- **TODO:** Decide where the function that selects the background from `tempC` should live.
- **Skills used:** /options, /log-decision

## 2026-12-12 — Narrow result rows and country

- **Did:** Defined the narrow layout and how the result row receives the country.
- **Options considered:** Keep three columns or use the two-column layout from Figma. Pass one combined place label or separate city and country props.
- **Decision & justification:** Use the Figma layout up to `680px` so Add City fits. The student chose to pass the country as «ещё один пропс, типа country name».
- **Concepts explained:** `grid-column: 1 / -1` lets the button span both columns.
- **TODO:** Add the media query and render `countryName`.
- **Skills used:** /composition-review, /log-decision

## 2026-12-12 — Search result tests

The student added three tests covering the displayed location and temperature, the Add City click, and the disabled Added button. All eight project tests passed locally. `SearchResult.tsx` reached 100% coverage, and the project reached 92.85% statement coverage. The narrow layout and country prop are in place.
