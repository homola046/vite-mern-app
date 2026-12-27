import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { BrowserRouter as Router } from 'react-router-dom'

import { AppProvider } from './context/AppContext.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import PostsProvider from './context/PostsContext.jsx'

import App from './App.jsx'

import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <AppProvider>
        <AuthProvider>
          <CartProvider>
            <PostsProvider>
              <App />
            </PostsProvider>
          </CartProvider>
        </AuthProvider>
      </AppProvider>
    </Router>
  </StrictMode>,
)
