import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './index.css'

/**
 * React Router v7 future flags.
 *
 * Both flags fix behaviour that React Router 6 already handles safely, and the
 * app opts into them so the console stays warning-free and the Phase 2 upgrade
 * to v7 is a no-op. `v7_startTransition` wraps router state updates in
 * startTransition, and `v7_relativeSplatPath` uses the v7 relative-path
 * resolution for splat routes. This app has no splat routes and no router-level
 * suspense, so neither changes any existing behaviour.
 */
const routerFutureFlags = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={routerFutureFlags}>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)
