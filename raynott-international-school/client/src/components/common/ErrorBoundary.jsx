import { Component } from 'react';
import './ErrorBoundary.css';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  handleReload = () => {
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      return (
        <main className="error-boundary">
          <div className="error-boundary__card">
            <h1>Something went wrong</h1>
            <p>
              We encountered an unexpected page error. Please return to the home page or refresh.
            </p>
            <button type="button" className="error-boundary__btn" onClick={this.handleReload}>
              Return to Home
            </button>
          </div>
        </main>
      );
    }

    return this.props.children;
  }
}
