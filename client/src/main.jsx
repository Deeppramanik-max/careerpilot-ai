import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { CareerProvider } from './context/CareerContext';
import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <CareerProvider>
      <App />
    </CareerProvider>
  </React.StrictMode>
);
