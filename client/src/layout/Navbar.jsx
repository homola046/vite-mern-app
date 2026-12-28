import React from 'react';
import { NavLink } from 'react-router-dom';

import { useAuth } from '../context/AuthContext';

import AccountButton from '../components/AccountButton';

import { FiLogIn, FiLogOut } from 'react-icons/fi';

export default function Navbar() {
  const { user } = useAuth();
  const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Catalogue', to: '/products' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact', to: '/contacxt' },
  ];

  return (
    <nav aria-label="Primary navigation" style={styles.nav}>
      <ul style={styles.navList}>
        {navItems.map(({ label, to }) => (
          <li key={to}>
            <NavLink
              to={to}
              end={to === '/'}
              style={({ isActive }) => ({
                color: isActive ? '#b45309' : '#0f172a',
                textDecoration: 'none',
                fontWeight: isActive ? '700' : '500',
                letterSpacing: '0.4px',
              })}
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div style={styles.divider} />

      <AccountButton />
    </nav>
  );
}

const styles = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '28px',
  },
  navList: {
    display: 'flex',
    alignItems: 'center',
    gap: '28px',
    listStyle: 'none',
    margin: 0,
    padding: 0,
  },
  navLink: {
    textDecoration: 'none',
    fontSize: '0.92rem',
    fontFamily: 'Space Grotesk, sans-serif',
    letterSpacing: '0.04em',
    padding: '6px 2px',
    transition: 'color 0.2s ease, border-color 0.2s ease',
  },
  divider: {
    width: '1px',
    height: '20px',
    backgroundColor: '#E2DBD0',
  },
  loginButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '9px 18px',
    backgroundColor: '#1C1B19',
    color: '#FDFBF7',
    border: '1px solid #1C1B19',
    borderRadius: '6px',
    fontSize: '0.86rem',
    fontWeight: '500',
    letterSpacing: '0.05em',
    cursor: 'pointer',
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '9px 18px',
    backgroundColor: 'transparent',
    color: '#1C1B19',
    border: '1px solid #CFC7BC',
    borderRadius: '6px',
    fontSize: '0.86rem',
    fontWeight: '500',
    letterSpacing: '0.05em',
    cursor: 'pointer',
  },
};
