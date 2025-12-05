import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // This imports your main App component

// 1. Find the hook in the HTML
const rootElement = document.getElementById('root');

// 2. Safety Check: If HTML is missing the ID
if (!rootElement) {
  document.body.innerHTML = '<h1 style="color:red">Fatal Error: Could not find <div id="root"> in index.html</h1>';
  throw new Error('Root element not found');
}

// 3. Mount the App
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);