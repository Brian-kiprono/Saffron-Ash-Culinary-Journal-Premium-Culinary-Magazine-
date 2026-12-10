import React from 'react';
import { Link } from 'react-router-dom';

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    if (import.meta.env.DEV) {
      console.error('[Saffron & Ash ErrorBoundary]', error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-2xl px-4 py-20 text-center">
          <p className="font-mono text-xs uppercase tracking-widest text-[#92400e]">
            Unexpected Display Error
          </p>
          <h1 className="mt-3 font-editorial text-4xl font-semibold text-[#161614]">
            Something interrupted this page.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#5c5850]">
            Your saved recipes and shopping list remain safe in local storage. Reload or return to
            the publication front page.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="border border-[#161614] bg-[#161614] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
            >
              Reload Page
            </button>
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="border border-[#d6d0c4] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#161614]"
            >
              Return Home
            </Link>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
