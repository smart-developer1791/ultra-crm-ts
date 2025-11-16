// src/main.tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

/**
 * Application entry point
 *
 * Renders the root React component into the DOM.
 * 
 * - StrictMode: Enables additional development checks and warnings
 * - createRoot: React 18+ concurrent rendering
 * 
 * @see https://react.dev/reference/react-dom/client/createRoot
 */
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element with id="root" not found in the DOM');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
