import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import App from './App';
import './index.css';

// Register PWA Service Worker for full offline support in Egyptian ERs/wards
registerSW({
  immediate: true,
  onOfflineReady() {
    // App shell and clinical seed data are now cached offline
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
