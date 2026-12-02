import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext'
import { CarrinhoProvider } from './context/CarrinhoContext'
import { FavoritosProvider } from './context/FavoritosContext'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <CarrinhoProvider>
          <FavoritosProvider>
            <App />
          </FavoritosProvider>
        </CarrinhoProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)