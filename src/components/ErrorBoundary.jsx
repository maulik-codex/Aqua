import { Component } from 'react'

/**
 * Error boundary for the aquarium builder (and similar trees).
 * @augments {Component<{ children: import('react').ReactNode }>}
 */
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-2xl border border-ocean-coral/40 bg-ocean-deep/90 p-8 text-center">
          <p className="font-heading text-lg font-semibold text-ocean-coral">
            Something went wrong in the aquarium builder.
          </p>
          <p className="mt-2 font-body text-sm text-white/70">
            Please refresh the page or clear saved data in site settings.
          </p>
          <button
            type="button"
            className="mt-6 rounded-full bg-ocean-teal px-6 py-2 font-body text-sm font-medium text-ocean-deep"
            onClick={() => this.setState({ hasError: false, error: null })}
          >
            Try again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
