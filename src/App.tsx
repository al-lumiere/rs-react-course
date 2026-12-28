/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */

import { useState, useEffect } from 'react';
import type { Theme } from './ThemeContext';
import { ThemeContext } from './ThemeContext';
import { RouterProvider, createRouter, createHashHistory } from '@tanstack/react-router';
import { routeTree } from './routeTree.gen';

const router = createRouter({
  routeTree,
  history: createHashHistory(),
});

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export function App() {
  const [theme, setTheme] = useState<Theme>('light');

  function toggleTheme() {
    return theme === 'light' ? setTheme('dark') : setTheme('light');
  }

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <ThemeContext value={{ theme, toggleTheme }}>
      <RouterProvider router={router} />
    </ThemeContext>
  );
}
