import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles.css';
import './fx.css';

const root = document.getElementById('root');
const app = <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}><App /></BrowserRouter>;
// pages are pre-rendered at build time (SSG): hydrate the existing HTML; the 404 shell is empty, so render it fresh
if (root.hasChildNodes()) hydrateRoot(root, app); else createRoot(root).render(app);
