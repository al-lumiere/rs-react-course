import { useState } from 'react';
import styles from './ErrorBoundary.module.css';

export function ErrorBoundaryDemo() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow === true) {
    throw new Error('Error Boundary demo');
  }

  return (
    <div className={styles.panel}>
      <div className={styles.row}>
        <div>
          <span>Interface test</span>
          <strong>Error Boundary demo</strong>
        </div>

        <button type="button" onClick={() => setShouldThrow(true)}>
          Test error
        </button>
      </div>
    </div>
  );
}
