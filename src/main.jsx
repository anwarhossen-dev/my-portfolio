import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import './utils/errorHandler.js'
import { initializeAnalytics } from './utils/analytics.js'

// GA4 is enabled only when VITE_GA_MEASUREMENT_ID is configured in the deployment environment.
initializeAnalytics();

// Suppress React DevTools message in production
if (typeof window !== 'undefined' && import.meta.env.PROD) {
  window.__REACT_DEVTOOLS_GLOBAL_HOOK__ = {
    isDisabled: true,
    supportsFiber: true,
    inject: () => {},
    onCommitFiberRoot: () => {},
    onCommitFiberUnmount: () => {},
  };
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
