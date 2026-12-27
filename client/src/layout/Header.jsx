import React, { useState, useEffect } from 'react';

import Navbar from './Navbar';
import MobileNavbar from './MobileNavbar';

import Logo from '../components/UI/Logo';

const DESKTOP_BREAKPOINT = 850;

export default function Header({
  isMenuOpen,
  onToggleMenu,
  onCloseMenu,
}) {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= DESKTOP_BREAKPOINT : true
  );

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= DESKTOP_BREAKPOINT;
      setIsDesktop(desktop);

      if (desktop && isMenuOpen) {
        onCloseMenu();
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen, onCloseMenu]);

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <Logo />

        {isDesktop ? (
          <Navbar />
        ) : (
          <MobileNavbar
            isMenuOpen={isMenuOpen}
            onToggleMenu={onToggleMenu}
          />
        )}
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 1001,
    height: '72px',
    backgroundColor: 'rgba(253, 251, 247, 0.92)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid #E8E2D9',
    color: '#1C1B19',
  },
  container: {
    maxWidth: '1200px',
    height: '100%',
    margin: '0 auto',
    padding: '0 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    fontSize: '1.2rem',
    fontWeight: '500',
    letterSpacing: '0.22em',
    textDecoration: 'none',
    color: '#1C1B19',
    fontFamily: 'Georgia, "Times New Roman", serif',
  },
};
