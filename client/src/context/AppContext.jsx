import { createContext, useContext, useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const toastTimerRef = useRef(null);
  const errorTimerRef = useRef(null);
  
  const navigate = useNavigate();

  const hideToast = () => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(null);
  };

  const showToast = (type, message, duration = 3000) => {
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

  const showError = (type, message, duration = 3000) => {
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current);
    setError({ type, message });
    errorTimerRef.current = setTimeout(() => {
      setError(null);
    }, duration);
  };

  return (
    <AppContext.Provider
      value={{
        error,
        showError,
        hideError,
        toast,
        showToast,
        hideToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
