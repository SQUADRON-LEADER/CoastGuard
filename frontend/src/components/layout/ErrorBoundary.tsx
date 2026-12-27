import React from 'react';

export default class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="mx-auto max-w-xl px-4 py-24">
        <h1 className="text-2xl font-bold text-ocean-800">This screen stopped working</h1>
        <p className="mt-3 text-ocean-700">Reload to try again. If you are in danger, call 112 or the Coast Guard on 1554.</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-6 min-h-[44px] rounded-xl bg-ocean-800 px-5 font-medium text-white">
          Reload page
        </button>
      </div>
    );
  }
}
