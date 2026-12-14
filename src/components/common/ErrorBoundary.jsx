import { Component } from 'react';
import Button from './Button';

// Catch rendering failures and let the user try the page again.
export default class ErrorBoundary extends Component {
  constructor(props) { super(props); this.state = { failed: false }; }
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    if (!this.state.failed) return this.props.children;
    return <div className="error-panel"><h2>Something went wrong</h2><p>Please try this page again.</p><Button onClick={() => this.setState({ failed: false })}>Retry</Button></div>;
  }
}
