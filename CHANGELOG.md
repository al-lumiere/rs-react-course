# Decision log — Weather Dashboard (Task 1)

> **2026-12-11 — Note:** The student clarified that she writes the application and makes commits herself after requesting implementation of the full plan. Continued with coaching.

## 2026-12-11 — Inline search results

- **Did:** The student refined the Figma prototype to show an Add City action in each result row.
- **Options considered:** Inline rows under the search form and a modal result. Compared how each would show the result and let the user add a city.
- **Decision & justification:** Use horizontal rows so the results look like the rows in an ordinary search.
- **Concepts explained:** Add City saves a particular result. Added confirms that the city is already in the saved list.
- **TODO:** Render the result area in React.
- **Skills used:** /options, /log-decision

## 2026-12-14 — Verify saved-city persistence

- **Did:** Connected `useLocalStorage` to App and manually checked that a reload during Refresh restores the cached card. Added hook tests for the initial value, reading a saved list, and writing an update.
- **Verification:** All 15 tests passed with 89.72% statement coverage. TypeScript passed, and Oxlint passed with warnings. The formatter flagged App, the hook, and its test file.
- **TODO:** Format the changed files and proceed to the Error Boundary.
- **Skills used:** /test-ideas, /review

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

## 2026-12-14 — Cancel an outdated city search

- **Did:** Agreed on how to handle an in-flight city search when a new search is submitted.
- **Options considered:** Abort the previous fetch in effect cleanup or let it finish and ignore its result using a local flag or a request ID. Reading in `docs/hooks.md`, Basic Hooks (`useEffect`).
- **Decision & justification:** Try aborting the previous fetch. The student said «мне не хочется загружать, собственно, нашу сеть запросов» when users change their search quickly or the server responds slowly.
- **Concepts explained:** A request ID guards UI updates. `AbortController` cancels the browser fetch through its signal, and the server may have already started processing the request.
- **TODO:** Connect the search effect, pass its signal to the fetch, and handle cancellation separately from a search error.

## 2026-12-14 — Open-Meteo request flow

- **Did:** Reviewed the submitted search state and the parameters for the Geocoding and Weather APIs.
- **Concepts explained:** `useEffect` reacts to a submitted search, and `fetch` sends the URL. Geocoding turns a city name into matching locations with coordinates. The weather endpoint takes coordinates and can return the current temperature.
- **TODO:** Connect the city-name lookup first and inspect the returned locations before adding the weather request.
- **Skills used:** /explain

## 2026-12-14 — Start the search with a city name

- **Did:** The student started building the lookup URL in `CitySearch` with `new URL` and `searchParams`.
- **Options considered:** Reviewed the inputs to the name-based Geocoding API and the coordinate-based Weather API in the Open-Meteo documentation.
- **Decision & justification:** Start with a city-name lookup («решила искать всё-таки по названию»), using the city name already submitted by the form.
- **Concepts explained:** Constructing a URL prepares a request. The async function sends it when the effect calls the function.
- **TODO:** Use the Geocoding API endpoint and send the lookup. Inspect its response before requesting weather.

## 2026-12-14 — Debug the first search submission

- **Did:** Traced why no geocoding request appeared. `CitySearch` starts with `loading` set to `true`, so `SearchInput` disables its submit button before the first search.
- **Concepts explained:** Loading begins when a search starts and ends when its request settles. An empty `finally` leaves the button disabled after the first request.
- **TODO:** Update the loading lifecycle and check that a city search sends `/v1/search` and that the button becomes available again after the response.
- **Skills used:** /debug-coach

## 2026-12-14 — Limit the city search to five results

- **Did:** Confirmed that the first geocoding request succeeded. The student saw ten matches for Berlin in the network response.
- **Options considered:** Show up to five or ten matches immediately, or show five with an option to request more. Compared list length, the number of locations that need weather data, and the option to refine a city name by country or region. Reading in the Open-Meteo Geocoding API docs, API Parameters.
- **Decision & justification:** Show up to five results («давай показывать до 5»). The choice is recorded. The student has yet to give a separate reason for the limit.
- **Concepts explained:** `count` sets the maximum number of matches. Country or region filters are applied before that limit. Selecting `results[0]` keeps only the first match.
- **TODO:** Set the geocoding limit to five and keep the results array for the rows in `CitySearch`.
- **Skills used:** /options

## 2026-12-14 — Define city search data types

- **Did:** The student connected the forecast results array to state and rendered one keyed `SearchResult` per record. The JSX syntax error is resolved.
- **Options considered:** Reuse `src/types.ts` for the search data types, or declare those types next to the fetching code in `CitySearch`.
- **Decision & justification:** Put the search data types in `src/types.ts`, continuing the shared type module the student already uses for `Unit` and `Units`.
- **Concepts explained:** Geocoding and forecast responses have their own shapes. The search state stores the row data assembled from both responses.
- **TODO:** Declare and import the types, annotate the parsed responses, and connect the existing error state to the UI.

## 2026-12-14 — Review the city search before testing

- **Did:** Reviewed the city search, status messages, result rows, and spinner after the student connected them. TypeScript and the production build passed. All eight existing tests passed individually. The empty CitySearch suite blocked the full test and coverage runs and caused a lint error. Oxfmt reported five files to format.
- **Concepts explained:** A mocked search test can verify loading, the rows returned for multiple places, Fahrenheit labels, and separate empty and error states. A cleanup signal also needs to guard state updates after pending work completes.
- **TODO:** Add the CitySearch tests, finish the abort guards, apply formatting, and rerun lint, format, tests, and coverage before pushing the search changes. Saved-city behavior is a later feature.
- **Skills used:** /review

## 2026-12-14 — City search integration tests pass

The student added mocked CitySearch tests for successful Fahrenheit results and loading, an empty geocoding response, and a forecast failure. All 11 project tests passed. Coverage reached 94.44% statements, 84% branches, 88.88% functions, and 96.92% lines. Oxlint passed with length warnings in the CitySearch implementation. The formatter still flagged the test file.

## 2026-12-14 — Defer splitting CitySearch

- **Did:** Tried extracting the geocoding request into a separate module, then restored the working CitySearch structure after the function-length warnings remained.
- **Options considered:** Continue extracting request or presentation logic now, or ship the tested search and discuss the component structure with the mentor.
- **Decision & justification:** Deferred by student — keep the current structure for this search commit and revisit splitting CitySearch after discussing the lint warnings with the mentor.
- **Concepts explained:** Oxlint reports function length as a warning in the current configuration and exits successfully.
- **TODO:** Revisit the component split after the mentor discussion. The harness, lint, formatter, production build, and all 11 tests passed. Coverage thresholds passed with 94.44% statement coverage.

## 2026-12-14 — Choose what the saved weather card displays

- **Did:** Sketched a compact saved-city card with example data.
- **Options considered:** Carry over the prototype's detailed metrics or keep the fields used by the saved-city flow.
- **Decision & justification:** Keep the city, country, temperature, condition text, update time, Refresh, and Remove. The student preferred the shorter card and chose to omit feels-like temperature, humidity, and wind from the application view.
- **Concepts explained:** The weather code can supply the condition text, and the saved fetch timestamp can supply the update time.
- **TODO:** Build the static WeatherCard with those fields before connecting the saved-locations collection.
- **Skills used:** /visualize

## 2026-12-14 — Pass a background variant to WeatherCard

- **Did:** Added a background variant to the card's display data type.
- **Options considered:** Calculate the color inside WeatherCard or calculate it when preparing the card data.
- **Decision & justification:** Pass the ready variant to WeatherCard so the display component can apply it directly. Recalculate the variant when a refresh produces a new temperature.
- **TODO:** Wire the variant into the search result and card markup, then supply the condition and update labels.

## 2026-12-14 — Keep the search unit on each saved city

- **Did:** Defined the saved-location type and reviewed how search units flow into Open-Meteo requests.
- **Options considered:** Store `C` or `F` directly, or convert to the `metric` and `imperial` values written in the local task's `SavedLocation` model.
- **Decision & justification:** For the current implementation, reuse `Unit` in `SavedLocation.units`. The student prefers carrying the same Celsius or Fahrenheit choice through the application and mapping it when building the API request.
- **TODO:** Confirm the accepted stored-model representation before final submission and use the saved unit when refreshing a city.

> **2026-12-14 — Units clarification:** The student reported that the course confirmed the saved-location model can use `C | F`. The project will keep the selected unit on each saved city and map it to the Open-Meteo parameter when making a request.

## 2026-12-14 — Use useState for saved cities

- **Did:** Connected the Add City button to a typed callback that sends a saved-location record to App.
- **Options considered:** Use `useState` with functional updates or `useReducer` with actions. Compared how each handles adding a city and updating one card by ID. Reading in `docs/hooks.md`, Basic and Advanced Hooks.
- **Decision & justification:** Use `useState` for the saved-cities array. The student chose it because it felt simpler to start with.
- **Concepts explained:** App can own the collection shared by the search and the saved cards. A functional update reads the latest array when a city is added.
- **TODO:** Connect the callback to the state, show the saved count, and render the saved records as cards.

> **2026-12-14 — State ownership:** The student chose to keep the saved-city state in App, the current common parent of CitySearch and the saved-city section.

## 2026-12-14 — Extract the saved-cities view

- **Did:** Identified the existing Your cities section, including its count, card mapping, and styles.
- **Options considered:** Keep the list markup in App or move it into a SavedLocations component alongside WeatherCard.
- **Decision & justification:** Move the saved-cities display into SavedLocations as a small refactor. Keep the shared array in App so search and the list use the same saved-city state.
- **TODO:** Move the section and its CSS, connect the props, and check that adding and removing a city still works.

## 2026-12-14 — Verify the saved-cities view

The student connected Remove, replaced the weather condition and update-time placeholders with data from each saved record, moved the saved-cities section into SavedLocations, and aligned the footer with the bottom of the viewport on short pages. Removal was checked manually. All 12 tests passed, with 87.87% statement coverage and 93.10% line coverage. The production build and formatting check passed. Oxlint exited successfully with warnings.

> **2026-12-14 — Delivery scope:** After the mentor discussion, the student chose to defer the larger refactor and finish the remaining assignment features and submission first.

## 2026-12-14 — Scope Refresh to one saved city

- **Did:** Connected Refresh to a per-city loading status and extracted SavedLocationCard from the list mapping.
- **Decision & justification:** Use one effect per saved card and keep the saved cities in App. This gives each request its own lifetime when a card is removed. Reuse the AbortController approach already used for city search.
- **TODO:** Connect the forecast helper to the card effect, report success or error to App, and cover the refresh lifecycle with a mocked test.

## 2026-12-14 — Keep Refresh and card rendering together

- **Options considered:** Keep SavedLocationCard as a separate request component or move its effect and data preparation into WeatherCardView.
- **Decision & justification:** Merge the two card components. The student found it clearer to follow the refresh request and the card rendering in one file.
- **TODO:** Move the existing effect and data mapping, connect the list to WeatherCardView, and recheck Refresh and Remove.

## 2026-12-14 — Verify Refresh for a saved city

The student connected the card effect to the saved forecast request and updated the matching record in App on success or error. The integration test now refreshes London, checks the new condition label, and verifies that there were three mocked API calls in total. All 12 tests passed. Coverage passed with 89.31% statements and 93.96% lines. TypeScript and formatting passed, and Oxlint exited successfully with warnings.

## 2026-12-14 — Save a restorable location state

- **Did:** Traced how a saved `loading` status would trigger a refresh after reload.
- **Options considered:** Reset `loading` when writing to storage or when restoring from it. Compared what DevTools would show and where a test would assert the reset. Reading in `docs/hooks.md`, Custom Hooks.
- **Decision & justification:** Reset `loading` to `idle` in the copy written to storage. The student tentatively chose «готовое состояние для следующего запуска».
- **Concepts explained:** React keeps the status of the active request. The saved copy can retain the last fetched weather with an idle status.
- **TODO:** Read the initial value in `useLocalStorage`, add persistence, and verify reload during a refresh.
- **Skills used:** /options, /log-decision

## 2026-12-14 — Scope the Error Boundary

- **Did:** Checked how the Error Boundary demo behaves in Figma Make.
- **Options considered:** Wrap the entire App or wrap the contents of `main`. Compared which parts of the page stay visible after an error. Reading in `docs/README.md`, Error Boundary.
- **Decision & justification:** The student tentatively chose to wrap `main` so the header and footer stay visible.
- **Concepts explained:** The fallback replaces the content inside the boundary. The demo button can sit at the bottom of that content.
- **TODO:** Add the boundary, a render-error trigger, and a fallback with recovery.
- **Skills used:** /options, /log-decision

## 2026-12-14 — Keep search available during a card error

- **Did:** Narrowed the Error Boundary to `SavedLocations` and `ErrorBoundaryDemo`.
- **Options considered:** Wrap the demo alone or wrap saved cards and the demo. Compared which parts of the page remain visible when the boundary shows its fallback.
- **Decision & justification:** Wrap saved cards and the demo. The student chose this scope because «Поиск пусть остаётся».
- **Verification:** All 15 existing tests, formatting, and the production build passed. Statement coverage is 86.70%. Oxlint passed with warnings.
- **TODO:** Test the fallback, preservation of the search input, and recovery.
- **Skills used:** /options, /review, /log-decision
