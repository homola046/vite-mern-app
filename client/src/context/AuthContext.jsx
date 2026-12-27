import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const STORAGE_USER_KEY = 'user';
const UPLOAD_FIELD_NAME = 'image';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_USER_KEY);
      return savedUser && savedUser !== 'undefined' ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem(STORAGE_USER_KEY);
      return null;
    }
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadButton, setLoadButton] = useState(false);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const toastTimerRef = useRef(null);
  const errorTimerRef = useRef(null);
  
  const navigate = useNavigate();

  const hideToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  };

  const showAuthToast = (type, message, duration = 5000) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ type, message });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, duration);
  };

  const hideError = () => {
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    setError(null);
  };

  const showAuthError = (type, message, duration = 5000) => {
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    setError({ type, message });
    errorTimerRef.current = setTimeout(() => {
      setError(null);
    }, duration);
  };

  const parseResponse = async (res) => {
    const text = await res.text();
    try {
      return text ? JSON.parse(text) : {};
    } catch {
      // Pokud server vrátil HTML nebo prostý text místo JSONu, vypíše ho do konzole
      console.error('Server nevrátil JSON, ale:', text);
      throw new Error(`Chyba serveru (${res.status}): Neplatná odpověď.`);
    }
  };

   // getcurrentuser
  const getcurrentuser = async () => {
    try {
      const res = await fetch(`${API_URL}/api/users/me`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await parseResponse(res);
      if (!res.ok) throw new Error(data.message || 'Not authenticated.');
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(data));
      setUser(data);
    } catch (err) {
      setUser(null);
      localStorage.removeItem(STORAGE_USER_KEY);
    }
  };

  // fetchallusers 
  const fetchallusers = async () => {
    try {
      const res = await fetch(`${API_URL}/api/users`, {
        method: 'GET',
        credentials: 'include',
      });
      const data = await parseResponse(res);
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
      const res = await fetch(`${API_URL}/api/users/register`, {
        method: 'POST',
        credentials: 'include',
        headers: isFormData ? undefined : { 'Content-Type': 'application/json' },
        body: isFormData ? payload : JSON.stringify(payload),
      });

      const data = await parseResponse(res);
      if (!res.ok) throw new Error(data.message || 'Registration failed.');

      setUser(data);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(data));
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
      const res = await fetch(`${API_URL}/api/users/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      const data = await parseResponse(res);
      if (!res.ok) throw new Error(data.message || 'Invalid email or password.');

      setUser(data);
      localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(data));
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
      const res = await fetch(`${API_URL}/api/users/logout`, {
        method: 'POST',
        credentials: 'include',
      });

      const data = await parseResponse(res);
      if (!res.ok) throw new Error('Sign-out failed.');

      showAuthToast('success', 'You have been signed out gracefully.');
    } catch (err) {
      showAuthError('error', err.message);
    } finally {
      setUser(null);
      setUsers([]);
      localStorage.removeItem(STORAGE_USER_KEY);
      setLoadButton(false);
      navigate('/login');
    }
  };

  // uploadAvatar – uploads file to Cloudinary via /api/users/upload
  const uploadAvatar = async (file) => {
    if (!file) {
      throw new Error('Nebyl vybrán žádný soubor.');
    }

    try {
      const formData = new FormData();
      formData.append(UPLOAD_FIELD_NAME, file);

      const res = await fetch(`${API_URL}/api/users/upload`, {
        method: 'POST',
        credentials: 'include',
        // Do NOT set Content-Type header manually; browser adds multipart boundary automatically
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Image upload to Cloudinary failed.');

      // V AuthContext.jsx uvnitř uploadAvatar:
      if (data.user) {
        setUser(data.user);
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(data.user));
        await fetchallusers();
      } else if (user && data.imageUrl) {
        // Pojistka: pokud je uživatel přihlášený, přepíšeme mu obrázek ihned
        const updatedUser = { ...user, image: data.imageUrl };
        setUser(updatedUser);
        localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(updatedUser));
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
