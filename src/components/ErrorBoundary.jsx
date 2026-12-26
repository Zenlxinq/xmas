import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    // Keep a concise console log for debugging without exposing raw stack traces to visitors
    if (typeof console !== 'undefined' && console.error) {
      console.error('Christmas Gift UI recovered from an error:', error, info);
    }
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            minHeight: '100svh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '24px',
            background: 'linear-gradient(180deg, #fce8f0 0%, #fff8f5 100%)',
            textAlign: 'center',
          }}
        >
          <div className="glass-card" style={{ maxWidth: 440, padding: '32px 24px' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: 12 }} aria-hidden="true">
              🎀
            </div>
            <h1 className="font-serif" style={{ margin: '0 0 10px', color: '#5a3c48', fontSize: '1.6rem' }}>
              Oops! A Little Ribbon Got Tangled
            </h1>
            <p style={{ margin: '0 0 22px', color: '#795663', fontSize: '0.96rem' }}>
              Something unexpected paused the wonderland. Tap below to gently reload your Christmas gift.
            </p>
            <button type="button" className="btn-pink" onClick={this.handleReload}>
              Reload Gift ✨
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
