import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import axios from 'axios';
import "@fontsource/inter";

axios.defaults.withCredentials = true;
const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
