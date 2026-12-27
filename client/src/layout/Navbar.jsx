import React from 'react';
import { useAuth } from '../context/AuthContext';

import CartButton from '../components/CartButton';
import AccountButton from '../components/AccountButton';
import NavLinks from './NavLinks';

export default function Navbar() {
  const { user } = useAuth();

  return (
    <nav
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '24px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '20px',
        }}
      >
        <NavLinks />
      </div>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          borderLeft: '1px dashed #ccc',
        }}
      >
        {user && <CartButton />}
        <AccountButton />
      </div>
    </nav>
  );
}
