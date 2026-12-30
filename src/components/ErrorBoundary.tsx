import { Component, type ErrorInfo, type ReactNode } from 'react';
import { BRAND } from '../config/brand';
import { reportClientError } from '../lib/analytics';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    reportClientError(error, `ErrorBoundary:${info.componentStack?.slice(0, 120) ?? ''}`);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-card border border-border rounded-2xl p-8 shadow-sheet text-center">
            <span className="eyebrow text-primary block mb-2">{BRAND.nameUpper}</span>
            <h1 className="display text-3xl text-foreground mb-3">SOMETHING WENT WRONG.</h1>
            <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
              An unexpected display error occurred. Reload the page or call our estimating desk at{' '}
              <a href={BRAND.phoneHref} className="text-primary font-semibold hover:underline">
                {BRAND.phoneDisplay}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-md bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 transition-colors cursor-pointer"
            >
              Reload page
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
