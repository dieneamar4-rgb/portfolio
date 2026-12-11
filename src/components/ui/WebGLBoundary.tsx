import { Component, type ReactNode } from 'react'

/** Si WebGL plante (vieux navigateur, GPU désactivé…), on affiche un fallback au lieu de casser la page. */
export class WebGLBoundary extends Component<{ children: ReactNode; fallback?: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.warn('[3D] scène désactivée :', error)
  }
  render() {
    return this.state.failed ? (this.props.fallback ?? null) : this.props.children
  }
}
