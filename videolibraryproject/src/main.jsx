import ReactDOM from 'react-dom/client';
import './index.css';
import React from 'react';
import reportWebVitals from './reportWebVitals';
import "bootstrap/dist/css/bootstrap.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js'; 
import App from './App.jsx'
import { CookiesProvider } from 'react-cookie'; 
import { createRoot } from 'react-dom/client';


createRoot(document.getElementById('root')).render(

  <React.StrictMode>
    <CookiesProvider>
      <App />
    </CookiesProvider>
  </React.StrictMode>
)
reportWebVitals();