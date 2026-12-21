import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import styles from './ErrorBoundary.module.css';

export class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className={styles.panel}>
          <div className={`${styles.row} ${styles.fallback}`}>
            <div>
              <span>Demo fallback</span>
              <strong>Something went wrong.</strong>
            </div>

            <button type="button" onClick={() => this.setState({ hasError: false })}>
              Reset demo
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
