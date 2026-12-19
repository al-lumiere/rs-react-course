import { createRootRoute, Outlet } from '@tanstack/react-router';
import { Header } from '../components/Header/Header';
import styles from '../styles/RootLayout.module.css';

const RootLayout = () => (
  <div className={styles.layout}>
    <Header />
    <main>
      <Outlet />
    </main>
  </div>
);

export const Route = createRootRoute({ component: RootLayout });
