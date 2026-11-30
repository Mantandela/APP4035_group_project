import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // picks the app.jsx code and places it in a dive in index.html or root
import App from './App.jsx'
import {BrowserRouter} from "react-router";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> 
    <App/>
    </BrowserRouter>
  </StrictMode>,
)
