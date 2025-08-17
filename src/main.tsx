import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter as Router } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';
import App from './App';
import './styles/global.css';
import 'normalize.css';

// Set the basename for the router
const basename = process.env.NODE_ENV === 'production' ? '/' : '/';

// Get the root container
const container = document.getElementById('root');

if (!container) {
  throw new Error('Failed to find the root element');
}

// Create a root
const root = createRoot(container);

// Render the app
root.render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <Router basename={basename}>
        <App />
      </Router>
    </I18nextProvider>
  </StrictMode>
);
