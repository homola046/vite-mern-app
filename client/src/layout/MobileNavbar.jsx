import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';

import CartButton from '../components/CartButton';
import AccountButton from '../components/AccountButton';
import NavLinks from './NavLinks';

export default function MobileNavbar() {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    const handleClickOutside = (e) => {
      // Zavře menu, pokud uživatel klikne mimo samotný box s odkazy a mimo hamburger tlačítko
      if (
        menuRef.current &&
        !menuRef.current.contains(e.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(e.target)
      ) {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = isOpen ? 'hidden' : '';

    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEsc);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
    }}>
      {/* Horní lišta: Košík, Účet + Hamburger */}
      {user && <CartButton />}

      <button
        ref={buttonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        style={{
          background: '#fff',
          width: '42px',
          height: '42px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '5px',
          padding: 0,
          border: isOpen ? '1px dashed #0f172a' : '1px dashed #0f172a',
          cursor: 'pointer',
          zIndex: 110,
          transition: 'background-color 0.2s ease',
        }}
      >
        <span style={{
            width: '20px',
            height: '2px',
            backgroundColor: '#0f172a',
            borderRadius: '2px',
            transform: isOpen ? 'translateY(6.8px) rotate(45deg)' : 'none',
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease',
          }}
        />
        <span style={{
            width: '20px',
            height: '2px',
            backgroundColor: '#0f172a',
            borderRadius: '2px',
            opacity: isOpen ? 0 : 1
          }}
        />
        <span style={{
            width: '20px',
            height: '2px',
            backgroundColor: '#0f172a',
            borderRadius: '2px',
            transform: isOpen ? 'translateY(-6.8px) rotate(-45deg)' : 'none',
            transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.2s ease',
          }}
        />
      </button>

      {/* Celoobrazovkové Overlay Menu */}
      <div style={{
        position: 'fixed',
        top: '85px', // Navazuje přesně pod Header
        left: 0,
        right: 0,
        bottom: 0,
        background: '#fff',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        zIndex: 100,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'flex-start',
        opacity: isOpen ? 1 : 0,
        visibility: isOpen ? 'visible' : 'hidden',
        transition: 'opacity 0.25s ease, visibility 0.25s ease',
      }}>
        <nav ref={menuRef} style={{
          width: '100%',
          maxWidth: '340px',
          background: '#fff',
          border: '1px dashed #999',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '18px',
          transform: isOpen ? 'translateY(0)' : 'translateY(-10px)',
          transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        }}>
          <span style={{
            textTransform: 'uppercase',
            letterSpacing: '0.12em',
            color: '#888',
            paddingBottom: '10px',
            borderBottom: '1px dashed #ddd',
            width: '100%',
            textAlign: 'center',
          }}>Navigace</span>

          <div onClick={closeMenu}>
            <NavLinks />
          </div>
        </nav>
      </div>
    </div>
  );
}