import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { ThemeProvider } from './context/ThemeContext';
import { DataProvider } from './context/DataContext';
import { AIProvider } from './context/AIContext';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <ThemeProvider>
            <DataProvider>
                <AIProvider>
                    <App />
                </AIProvider>
            </DataProvider>
        </ThemeProvider>
    </React.StrictMode>
);
