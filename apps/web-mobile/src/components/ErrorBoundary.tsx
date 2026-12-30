import { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
  label?: string;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Error is displayed gracefully in fallback UI.
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;
      return (
        <div className="rounded-2xl border border-amber-300/60 bg-[var(--warn-bg)] p-5 text-[var(--warn-ink)]">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div className="space-y-2">
              <p className="font-semibold">
                {this.props.label ?? "কম্পোনেন্টটি লোড হতে সমস্যা হয়েছে"}
              </p>
              <p className="text-sm opacity-90">{this.state.message}</p>
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, message: "" })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--surface-card)] px-3 py-1.5 text-sm font-medium text-[var(--ink-primary)] border border-[var(--border-hairline)]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                আবার চেষ্টা করুন
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
