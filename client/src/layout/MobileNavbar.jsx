import React from 'react';
import { FiMenu, FiX } from 'react-icons/fi';

export default function MobileNavbar({ isMenuOpen, onToggleMenu }) {
  return (
    <nav aria-label="Mobile navigation" style={styles.nav}>
      <button
        type="button"
        onClick={onToggleMenu}
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isMenuOpen}
        style={styles.hamburgerButton}
      >
        <span
          style={{
            ...styles.iconLayer,
            opacity: isMenuOpen ? 0 : 1,
            transform: isMenuOpen ? 'rotate(90deg) scale(0.75)' : 'rotate(0deg) scale(1)',
          }}
        >
          <FiMenu size={24} strokeWidth={1.5} />
        </span>

        <span
          style={{
            ...styles.iconLayer,
            opacity: isMenuOpen ? 1 : 0,
            transform: isMenuOpen ? 'rotate(0deg) scale(1)' : 'rotate(-90deg) scale(0.75)',
          }}
        >
          <FiX size={24} strokeWidth={1.5} />
        </span>
      </button>
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
  },
  hamburgerButton: {
    position: 'relative',
    background: 'transparent',
    border: '1px solid transparent',
    borderRadius: '50%',
    width: '42px',
    height: '42px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#1C1B19',
    cursor: 'pointer',
  },
  iconLayer: {
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'opacity 0.3s ease, transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
  },
};
