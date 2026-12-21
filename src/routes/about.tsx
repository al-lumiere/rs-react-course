import { createFileRoute } from '@tanstack/react-router';
import styles from '../styles/about.module.css';

export const Route = createFileRoute('/about')({
  component: Index,
});

function Index() {
  return (
    <div className={styles.about}>
      <h1>О проекте</h1>
      <p>Автор: Александра Плетежёва</p>
      <a className={styles.aboutCourse} href="https://rs.school/courses/reactjs">
        Курс RS School React
      </a>
    </div>
  );
}
