import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import { initMicrosoftClarity } from './lib/analytics';

// Fetch fonts early, but keep remote CSS off the critical rendering path.
document.querySelectorAll<HTMLLinkElement>('link[data-font-style]').forEach(link => {
  link.rel = 'stylesheet';
});

initMicrosoftClarity();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
