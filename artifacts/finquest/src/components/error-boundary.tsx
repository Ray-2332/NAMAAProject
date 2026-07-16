import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

// Last-resort safety net: catches render-time crashes anywhere in the tree
// (a malformed API response, a bad prop, etc.) and shows a recoverable
// screen instead of a blank white page — critical for a live demo.
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Unhandled render error:', error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <div className="min-h-[100dvh] bg-[#F7F9FC] text-[#071E2F] flex flex-col items-center justify-center p-6 text-center gap-5">
        <div className="text-5xl">😕</div>
        <div>
          <h1 className="text-lg font-black mb-1.5">حدث خطأ غير متوقع</h1>
          <p className="text-sm text-[#071E2F]/50 max-w-xs">Something went wrong. Reloading usually fixes it.</p>
        </div>
        <button
          onClick={() => window.location.assign('/')}
          data-testid="button-error-reload"
          className="h-12 px-6 rounded-2xl text-sm font-bold bg-gradient-primary text-white shadow-md active:scale-[0.98] transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          إعادة التحميل · Reload
        </button>
      </div>
    );
  }
}
