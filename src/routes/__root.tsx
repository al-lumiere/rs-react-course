import { createRootRoute, Outlet } from '@tanstack/react-router';
import { Header } from '../components/Header/Header';
import { NotFound } from '../components/NotFound/NotFound';

const RootLayout = () => (
  <div>
    <Header />
    <main>
      <Outlet />
    </main>
  </div>
);

export const Route = createRootRoute({ component: RootLayout, notFoundComponent: NotFound });
