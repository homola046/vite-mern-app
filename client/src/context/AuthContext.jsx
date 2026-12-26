import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api/users').replace(/\/$/, '');

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadButton, setLoadButton] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);
  const timerRef = useRef(null);
  
  const navigate = useNavigate();

  const hideToast = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setToast(null);
  }

  const showAuthToast = (type, message, duration = 5000) => {
    // Pokud už běží předchozí časovač, zrušíme ho
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setToast({ type, message });

    // Automatické zavření po uplynutí času (výchozí 8s)
    timerRef.current = setTimeout(() => {
      setToast(null);
    }, duration);
  }

  const hideError = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setError(null);
  }

  const showAuthError = (type, message, duration = 5000) => {
    // Pokud už běží předchozí časovač, zrušíme ho
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    setError({ type, message });

    // Automatické zavření po uplynutí času (výchozí 8s)
    timerRef.current = setTimeout(() => {
      setError(null);
    }, duration);
  }


  // getcurrentuser
  const getcurrentuser = async () => {
    try {
      const res = await fetch(`${API_URL}/me`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Not authenticated.');
      setUser(data);
    } catch (err) {
      setUser(null);
    }
  }; 
    // fetchallusers
  const fetchallusers = async () => {
    try {
      const res = await fetch(`${API_URL}/`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Unable to load member directory.');
      setUsers(data);
    } catch (err) {
      showAuthError('error', err.message);
    }
  };

  // register
  const register = async (payload) => {
    setLoading(true);
    setLoadButton(true);

    try {
      const isFormData = payload instanceof FormData;
      const res = await fetch(`${API_URL}/register`, {
        method: 'POST',
        credentials: 'include',
        headers: isFormData ? undefined : { 'Content-Type': 'application/json' },
        body: isFormData ? payload : JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Registration failed.');

      setUser(data);
      showAuthToast('success', 'Welcome. Your membership profile has been created.');
      return true;
    } catch (err) {
      showAuthError('error', err.message);
      return false;
    } finally {
      setLoading(false);
      setLoadButton(false);
    }
  };

  // login
  const login = async (email, password) => {
    setLoading(true);
    setLoadButton(true);

    try {
      const res = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Invalid email or password.');

      setUser(data);
      showAuthToast('success', 'Welcome back. Your session is now active.');
      return true;
    } catch (err) {
      showAuthError('error', err.message);
      return false;
    } finally {
      setLoading(false);
      setLoadButton(false);
    }
  };

  // logout
  const logout = async () => {
    setLoadButton(true);

    try {
      const res = await fetch(`${API_URL}/logout`, {
        method: 'POST',
        credentials: 'include',
      });

      if (!res.ok) throw new Error('Sign-out failed.');

      setUser(null);
      setUsers([]);
      showAuthToast('success', 'You have been signed out gracefully.');
    } catch (err) {
      showAuthError('error', err.message);
    } finally {
      setLoadButton(false);
      navigate('/login');
    }
  };

  // uploadAvatar – uploads file to Cloudinary via /api/users/upload
  const uploadAvatar = async (file) => {
    try {
      const formData = new FormData();
      formData.append('image', file);

      const res = await fetch(`${API_URL}/upload`, {
        method: 'POST',
        credentials: 'include',
        // Do NOT set Content-Type header manually; browser adds multipart boundary automatically
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Image upload to Cloudinary failed.');

      if (data.user) {
        setUser(data.user);
        await fetchallusers();
      }
      showAuthToast('success', 'Portrait uploaded to Cloudinary successfully.');
      return data.imageUrl;
    } catch (err) {
      showAuthError('error', err.message);
      return null;
    }
  };

  useEffect(() => {
    getcurrentuser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        loading,
        loadButton,
        error,
        hideError,
        toast,
        showAuthToast,
        hideToast,
        getcurrentuser,
        fetchallusers,
        uploadAvatar,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
