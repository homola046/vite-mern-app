import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import RootLayout from './layout/RootLayout';

import Landing from './pages/Landing';
import Products from './pages/Products';
import DetailProduct from './pages/DetailProduct';
import Cart from './pages/Cart';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Users from './pages/Users';
import NotFound from './pages/NotFound';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <Navigate to="/login" replace />;
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

const AuthGuard = ({ children }) => {
  const { user } = useAuth();
  if (user) return <Navigate to="/dashboard" replace />;
  return children;
};

function App() {
  return (
    <div className='app'>
      <Routes>
        <Route path="/" element={<RootLayout />}>
          <Route index element={<Landing />} />
          <Route 
            path="/products" 
            element={
              <ProtectedRoute>
                <Products />
              </ProtectedRoute>
          }/>
          <Route 
            path="/products/:id" 
            element={
              <ProtectedRoute>
                 <DetailProduct />
              </ProtectedRoute>
          }/>
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={
            <AuthGuard>
              <Login />
            </AuthGuard>
          }/>
          <Route path="/register" element={
            <AuthGuard>
              <Register />
            </AuthGuard>
          }/>
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
          }/>
          <Route
            path="/users"
            element={
              <ProtectedRoute>
                <Users />
              </ProtectedRoute>
          }/>
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
