import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './styles.css';
import App from './App';

const root = document.getElementById('root');
if (!root) throw new Error('The portfolio root element is missing.');
const slug = location.pathname.match(/\/projects\/([^/]+)/)?.[1];
const roleSlug = location.pathname.match(/\/for\/([^/]+)/)?.[1];
const application = (
  <StrictMode>
    <App slug={slug} roleSlug={roleSlug} />
  </StrictMode>
);
if (root.hasChildNodes()) hydrateRoot(root, application);
else createRoot(root).render(application);
