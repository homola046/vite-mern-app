import React from 'react';
import { NavLink } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import Logout from '../components/Logout';

import { FiLogIn, FiLogOut, FiHome, FiCompass, FiUser, FiSettings } from 'react-icons/fi';

export default function MenuOverlay({ isOpen, onClose }) {
  const { user } = useAuth();
  const navItems = [
    { label: 'Home', to: '/', icon: FiHome },
    { label: 'Catalogue', to: '/products', icon: FiCompass },
    { label: 'Account', to: '/account', icon: FiUser },
    { label: 'Preferences', to: '/preferences', icon: FiSettings },
  ];

  return (
    <div
      onClick={onClose}
      aria-hidden={!isOpen}
      style={{
        ...styles.overlayBackdrop,
        opacity: isOpen ? 1 : 0,
        visibility: isOpen ? 'visible' : 'hidden',
        pointerEvents: isOpen ? 'auto' : 'none',
      }}
    >
      {/* Prevent clicks inside the drawer from closing MenuOverlay */}
      <aside
        onClick={(event) => event.stopPropagation()}
        style={{
          ...styles.drawerPanel,
          transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
        }}
      >
        <nav style={styles.navContainer}>
          <div>
            <p style={styles.menuCaption}>NAVIGATION</p>
            <ul style={styles.navList}>
              {navItems.map(({ label, to, icon: Icon }, index) => (
                <li
                  key={to}
                  style={{
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? 'translateX(0)' : 'translateX(-14px)',
                    transition: `opacity 0.35s ease ${0.06 * index + 0.08}s, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${0.06 * index + 0.08}s`,
                  }}
                >
                  <NavLink
                    to={to}
                    end={to === '/'}
                    onClick={onClose}
                    style={({ isActive }) => ({
                      ...styles.navLink,
                      color: isActive ? '#b45309' : '#0f172a',
                      fontWeight: isActive ? '500' : '400',
                    })}
                  >
                    <Icon size={18} strokeWidth={1.5} style={styles.navIcon} />
                    <span>{label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <div style={{
                marginTop: '15px',
                padding: '10px 0'
            }}>
                {user ? (
                    <>
                        <NavLink
                            to='/login'
                            onClick={onClose}
                            style={styles.logoutButton}
                        >
                            <FiLogOut size={17} strokeWidth={1.6} />
                            <span>SignIn</span>
                        </NavLink>
                        <NavLink
                            to='/register'
                            onClick={onClose}
                            style={styles.logoutButton}
                        >
                            <FiLogOut size={17} strokeWidth={1.6} />
                            <span>Register</span>
                        </NavLink>
                    </>
                ) : (
                    <Logout />
                )}
            </div>
          </div>
        </nav>
      </aside>
    </div>
  );
}

const styles = {
  overlayBackdrop: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(28, 27, 25, 0.38)',
    backdropFilter: 'blur(4px)',
    transition: 'opacity 0.38s cubic-bezier(0.22, 1, 0.36, 1), visibility 0.38s ease',
    zIndex: 1000,
  },
  drawerPanel: {
    position: 'fixed',
    top: '72px',
    left: 0,
    bottom: 0,
    width: '285px',
    maxWidth: '82vw',
    backgroundColor: '#FDFBF7',
    borderRight: '1px solid #E8E2D9',
    boxShadow: '16px 0 40px rgba(28, 27, 25, 0.08)',
    transition: 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
    padding: '32px 24px',
    boxSizing: 'border-box',
  },
  navContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    height: '100%',
  },
  menuCaption: {
    fontSize: '0.7rem',
    letterSpacing: '0.18em',
    color: '#8C857B',
    margin: '0 0 20px 14px',
    fontWeight: '600',
  },
  navList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
    textDecoration: 'none',
    fontSize: '0.98rem',
    letterSpacing: '0.02em',
    padding: '12px 14px',
    borderRadius: '8px',
    transition: 'background-color 0.2s ease, color 0.2s ease',
  },
  navIcon: {
    color: '#8C7355',
  },
  footer: {
    borderTop: '1px solid #E8E2D9',
    paddingTop: '24px',
  },
  loginButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '13px 20px',
    backgroundColor: '#1C1B19',
    color: '#FDFBF7',
    border: '1px solid #1C1B19',
    borderRadius: '8px',
    fontSize: '0.92rem',
    fontWeight: '500',
    letterSpacing: '0.06em',
    cursor: 'pointer',
  },
  logoutButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '13px 20px',
    backgroundColor: 'transparent',
    color: '#1C1B19',
    border: '1px solid #CFC7BC',
    borderRadius: '8px',
    fontSize: '0.92rem',
    fontWeight: '500',
    letterSpacing: '0.06em',
    cursor: 'pointer',
  },
};
