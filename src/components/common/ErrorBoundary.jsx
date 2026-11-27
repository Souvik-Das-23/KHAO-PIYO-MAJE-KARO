import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-ivory-100 flex items-center justify-center p-6 text-center">
          <div className="bg-white p-8 rounded-3xl border border-ivory-300 shadow-soft-xl max-w-lg space-y-4">
            <span className="text-3xl">👑</span>
            <h1 className="font-serif font-bold text-2xl text-charcoal-900">KHAO PIYO MAJE KARO</h1>
            <p className="text-xs text-charcoal-600">
              The palace dining portal encountered a temporary rendering exception.
            </p>
            <div className="p-3 bg-ivory-50 rounded-xl text-left text-xs font-mono text-rose-600 overflow-x-auto max-h-40">
              {this.state.error?.toString()}
            </div>
            <button
              onClick={() => {
                localStorage.clear();
                window.location.href = '/';
              }}
              className="px-6 py-2.5 rounded-full bg-charcoal-900 text-ivory-50 text-xs font-bold uppercase tracking-wider"
            >
              Reset Palace Session & Reload
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
