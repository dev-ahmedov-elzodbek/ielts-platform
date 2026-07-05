import './index.css';
import ReactDOM from 'react-dom/client';
import { App } from './App';

// Eski/buzilgan service worker larni o'chirish
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.getRegistrations().then((registrations) => {
    registrations.forEach((sw) => sw.unregister());
  });
}

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <App />
);
