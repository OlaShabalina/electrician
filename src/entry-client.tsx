import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter, HashRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
import './index.css';

declare const __HASH_ROUTER__: boolean;
const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

const app = (
  <StrictMode>
    <HelmetProvider>
      {__HASH_ROUTER__ ? (
        <HashRouter><App /></HashRouter>
      ) : (
        <BrowserRouter basename={basename}><App /></BrowserRouter>
      )}
    </HelmetProvider>
  </StrictMode>
);

const root = document.getElementById('root')!;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
