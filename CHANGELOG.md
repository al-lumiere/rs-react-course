# Decision log — Weather Dashboard (Task 1)

## 2026-12-14 — State for saved locations

- **Options considered:** Keep a single saved-locations array in `useState` with functional updates, or use `useReducer` with actions for adding, removing, and updating a city.
- **Decision & justification:** Use `useState`. The student found it easier to follow for one collection and a small set of operations. `App` owns the list because the search needs to show which cities are already saved and the saved-cities section needs the same records.
- **How it works:** Each update starts from the previous array. Refresh tracks loading, success, or error on the matching city by ID.

## 2026-12-14 — Custom hook for persistence

- **Options considered:** Keep the browser-storage reads and writes in `App`, or put them in a reusable `useLocalStorage` hook.
- **Decision & justification:** Extract `useLocalStorage` so the saved cities survive a reload and the storage logic can be used and tested independently. Keep the city-specific add, remove, and refresh logic in `App`, where the application already owns the collection.
- **How it works:** The hook reads the initial value and writes updates. `App` prepares a copy for storage in which `loading` becomes `idle`, so the next launch can show the last saved weather without restarting an interrupted refresh.

## 2026-12-14 — Behavior-focused tests

- **Options considered:** Assert what the user sees or can do, or inspect how the components hold state and run effects.
- **Decision & justification:** Test observable behavior with Vitest and React Testing Library. Search tests cover loading, results, and error feedback. App tests check that adding a city creates a card, refreshing it shows updated weather, and recovering from the demo error restores the saved-cities section while preserving the search text.
- **How it works:** Mock weather requests so tests can drive the same UI through predictable responses. Test the persistence hook through its public return value and what it reads from and writes to storage.
