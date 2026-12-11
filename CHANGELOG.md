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
