import { Component } from 'react';

// Keeps one broken decoration from taking the whole page down.
export default class Boundary extends Component {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {}

  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children;
  }
}
