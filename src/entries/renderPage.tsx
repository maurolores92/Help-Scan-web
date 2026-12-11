import React from 'react';
import ReactDOM from 'react-dom/client';
import '../index.css';

/** Monta una página del sitio en #root (cada HTML tiene su propia entrada). */
export const renderPage = (page: React.ReactElement): void => {
  const root = document.getElementById('root');
  if (!root) throw new Error('No se encontró el elemento #root');
  ReactDOM.createRoot(root).render(<React.StrictMode>{page}</React.StrictMode>);
};
