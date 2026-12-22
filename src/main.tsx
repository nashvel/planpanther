import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import {
  initErrorMonitoring,
  initOutboundLinkTracking,
  injectVerificationMetaTags,
} from './lib/analytics.ts';
import './index.css';

initErrorMonitoring();
initOutboundLinkTracking();
injectVerificationMetaTags();

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {
      // Service worker registration failed — app continues normally
    });
  });
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
