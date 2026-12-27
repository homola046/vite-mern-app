import React, { useEffect, useState } from 'react';

import Logo from '../components/UI/Logo';

import Navbar from './Navbar';
import MobileNavbar from './MobileNavbar';

export default function Header() {
  const [isNavbar, setIsNavbar] = useState(window.innerWidth > 1000);
  useEffect(() => {
      const handleResize = () => setIsNavbar(window.innerWidth > 1000);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [isMobileNavbar, setIsMobileNavbar] = useState(window.innerWidth <= 1000);
  useEffect(() => {
      const handleResize = () => setIsMobileNavbar(window.innerWidth <= 1000);
      window.addEventListener('resize', handleResize);
      return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <header
      style={{
        background: '#fff',
        backdropFilter: 'blur(8px)',
        borderBottom: '1px dashed #999',
        padding: '0 36px',
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 50,
      }}
    >
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
        <Logo />
      </div>

      <div style={{ display: 'flex', alignItems: 'center' }}>
        {isNavbar && (
          <Navbar />
        )}
        {isMobileNavbar && (
          <MobileNavbar />
        )}
      </div>
    </header>
  );
}