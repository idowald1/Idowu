import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Extend React's HTMLAttributes to include non-standard directory attributes
// for the folder upload functionality.
declare module 'react' {
  interface InputHTMLAttributes<T> {
    webkitdirectory?: string;
    mozdirectory?: string;
  }
}

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
