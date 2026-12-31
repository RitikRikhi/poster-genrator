import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

/**
 * Top-level runtime error guard so unexpected client-side failures never leave
 * attendees staring at a blank crashed screen.
 */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('Unhandled UI error:', error, info);
  }

  handleReload = (): void => {
    window.location.reload();
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#1e0208] px-4 text-center text-[#faf3ef]">
          <div className="yuvaan-card max-w-md rounded-2xl p-8">
            <p className="font-condensed text-[11px] font-semibold tracking-[0.12em] text-[#f7a928] uppercase">
              YUVAAN 2026–27
            </p>
            <h1 className="mt-2 font-display text-xl font-bold text-[#faf3ef]">
              Something went wrong
            </h1>
            <p className="mt-2 font-sans text-sm text-[#d2b6bd]">
              We hit an unexpected issue displaying the personalised poster page. Reload the
              page to continue — your photo is never uploaded or stored.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-[#b01830] via-[#8f1025] to-[#740c1d] px-5 py-3 font-sans text-sm font-semibold text-white ring-1 ring-[#ff6b81]/45 transition-all hover:brightness-110"
            >
              <RefreshCw className="h-4 w-4" />
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
