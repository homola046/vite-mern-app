import React from 'react';
import { NavLink } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import Logout from '../components/Logout';

import { FiLogIn, FiLogOut, FiHome, FiCompass, FiUser, FiSettings } from 'react-icons/fi';

export default function MenuOverlay({ isOpen, onClose }) {
  const { user } = useAuth();
  const navItems = [
    { label: 'Home', to: '/', icon: <FiHome /> },
    { label: 'Catalogue', to: '/products', icon: <FiCompass />},
    { label: 'Users', to: '/users', icon: <FiUser />},
    { label: 'Preferences', to: '/preferences', icon: <FiSettings />},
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
              {navItems.map((item, index) => (
                <li
                  key={index}
                  style={{
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? 'translateX(0)' : 'translateX(-14px)',
                    transition: `opacity 0.35s ease ${0.06 * index + 0.08}s, transform 0.4s cubic-bezier(0.22, 1, 0.36, 1) ${0.06 * index + 0.08}s`,
                  }}
                >
                  <NavLink
                    to={item.to}
                    onClick={onClose}
                    style={({ isActive }) => ({
                      ...styles.navLink,
                      color: isActive ? '#b45309' : '#0f172a',
                      fontWeight: isActive ? '600' : '400',
                    })}
                  >
                    <span style={styles.navIcon}>{item.icon}</span>
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <div style={{
                marginTop: '15px',
                padding: '10px 0'
            }}>
                {!user ? (
                    <>
                        <NavLink
                            to='/login'
                            onClick={onClose}
                            style={({ isActive }) => ({
                              ...styles.authButton,
                              color: isActive ? '#b45309' : '#0f172a',
                              fontWeight: isActive ? '600' : '400',
                            })}
                        >
                            <FiLogOut size={17} strokeWidth={1.6} />
                            <span>SignIn</span>
                        </NavLink>
                        <NavLink
                            to='/register'
                            onClick={onClose}
                            style={({ isActive }) => ({
                              ...styles.authButton,
                              color: isActive ? '#b45309' : '#0f172a',
                              fontWeight: isActive ? '600' : '400',
                            })}
                        >
                            <FiLogOut size={17} strokeWidth={1.6} />
                            <span>Register</span>
                        </NavLink>
                    </>
                ) : (
                  <NavLink to='#' onClick={onClose}>
                    <Logout />
                  </NavLink>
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
    background: 'rgba(253, 251, 247, 0.92)',
    borderRight: '1px solid #999',
    transition: 'transform 0.42s cubic-bezier(0.22, 1, 0.36, 1)',
    padding: '32px 24px',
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
    display: 'flex',
    flexDirection: 'column',
  },
  navLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    textDecoration: 'none',
    fontSize: '0.98rem',
    letterSpacing: '0.02em',
    padding: '12px 14px',
    borderRadius: '8px',
    transition: 'background-color 0.2s ease, color 0.2s ease',
  },
  navIcon: {
    color: '#b45309',
    fontSize: '20px'
  },
  authButton: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    padding: '13px 20px',
    margin: '10px 0',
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
