import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { UserProvider } from './session/UserProvider.jsx'
import { CookiesProvider } from 'react-cookie';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserProvider>
      <CookiesProvider>
        <App />
      </CookiesProvider>
    </UserProvider>
  </StrictMode>,
)
