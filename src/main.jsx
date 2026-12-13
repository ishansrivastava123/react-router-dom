import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import history from './Routes/history.js'
import Child from './Components/Child.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Child />
    <BrowserRouter history={history}>
      <App />
    </BrowserRouter>
  </StrictMode>,
)