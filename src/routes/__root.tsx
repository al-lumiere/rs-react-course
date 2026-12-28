import { createRootRoute, Outlet } from '@tanstack/react-router';
import { Header } from '../components/Header/Header';

const RootLayout = () => (
  <div>
    <Header />
    <main>
      <Outlet />
    </main>
  </div>
);

export const Route = createRootRoute({ component: RootLayout });
