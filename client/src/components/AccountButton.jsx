import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import AccountDropdown from './AccountDropdown';

const AccountButton = () => {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!user) {
    return (
      <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
        <Link to="/login" style={{ color: '#0F172A', textDecoration: 'none', fontSize: '15px', padding: '10px 15px', fontWeight: '500' }}>
          SignIn
        </Link>
        <Link
          to="/register"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '9px 18px',
            backgroundColor: '#0F172A',
            color: '#FDFBF7',
            border: '1px solid #0F172A',
            borderRadius: '6px',
            fontSize: '0.86rem',
            fontWeight: '500',
            letterSpacing: '0.05em',
            cursor: 'pointer',
                  }}
        >
          Register
        </Link>
      </div>
    );
  }

  return (
    <div ref={dropdownRef} style={{ position: 'relative' }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: 'transparent',
          color: '#0F172A',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          border: 'none',
          padding: '5px 10px',
          cursor: 'pointer',
        }}
      >
        {user.image ? (
          <img
            src={user.image}
            alt={user.name}
            style={{ width: '26px', height: '26px', borderRadius: '50%', objectFit: 'cover' }}
          />
        ) : (
          <FiUser size={26} />
        )}
        <span style={{ fontSize: '0.88rem', fontWeight: '500' }}>{user.email}</span>
        {open ? (
          <FiChevronUp />
        ) : (
          <FiChevronDown />
        )}
      </button>
      {open && <AccountDropdown user={user} closeDropdown={() => setOpen(false)} />}
    </div>
  );
};

export default AccountButton;