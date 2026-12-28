import { useState, useEffect, useCallback } from 'react';
import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';

import Header from './Header';
import MenuOverlay from './MenuOverlay';

import Spinner from '../components/UI/Spinner';
import { Toast } from '../components/UI/Toast';

const RootLayout = () => {
  const { loading } = useAuth();
  const { toast, hideToast }  = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const closeMenu = useCallback(() => {
    setIsMenuOpen(false);
  }, []);

  // Close MenuOverlay on Escape key press
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && isMenuOpen) {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMenuOpen, closeMenu]);

  // Prevent background scrolling when MenuOverlay is open
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: '#f8fafc',
      color: '#0F172A',
      fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    }}>
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={hideToast}
        />
      )}
      <Header
        isMenuOpen={isMenuOpen}
        onToggleMenu={toggleMenu}
        onCloseMenu={closeMenu}
      />
      <MenuOverlay
        isOpen={isMenuOpen}
        onClose={closeMenu}
      />

      <main style={{ flexGrow: 1, width: '100%', maxWidth: '1280px', margin: '0 auto' }}>
        {loading ? <Spinner fullPage={true} size={50} /> : <Outlet />}
      </main>

      <footer style={{
        background: 'rgba(253, 251, 247, 0.92)',
        color: '#0F172A',
        borderTop: '1px dashed #999',
        padding: '1rem 1.5rem',
        textAlign: 'center',
        fontSize: '0.88rem'
      }}>
        <p style={{ margin: '0 0 0.4rem 0', color: '#0F172A', fontWeight: '600', letterSpacing: '0.8px' }}>
          UNDERCODE Artist &mdash; Precision Programming &amp; Bespoke Design
        </p>
        <p style={{ margin: 0 }}>{new Date().getFullYear()} UNDERCODE Artist. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default RootLayout;
