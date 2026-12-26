import { Link } from 'react-router-dom';

import Logout from './Logout';

const AccountDropdown = ({ user, closeDropdown }) => {
  return (
    <div style={{
      position: 'absolute',
      top: '125%',
      right: 0,
      width: '235px',
      background: '#fff',
      border: '1px solid #999',
      borderRadius: '6px',
      boxShadow: '0 10px 25px rgba(15, 23, 42, 0.15)',
      zIndex: 1000,
      overflow: 'hidden',
    }}>
      <div style={{ padding: '0.85rem 1rem', borderBottom: '1px solid #f1f5f9', backgroundColor: '#f8fafc' }}>
        <p style={{ margin: 0, fontWeight: '700', color: '#0f172a', fontSize: '0.9rem' }}>
          {user.name} {user.surname}
        </p>
        <p style={{ margin: 0, color: '#64748b', fontSize: '0.78rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {user.email}
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', padding: '0.35rem 0' }}>
        <Link
          to="/dashboard"
          onClick={closeDropdown}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1rem', textDecoration: 'none', color: '#334155', fontSize: '0.9rem' }}
        >
          Client Dashboard
        </Link>
        <Link
          to="/users"
          onClick={closeDropdown}
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1rem', textDecoration: 'none', color: '#334155', fontSize: '0.9rem' }}
        >
          Registered Members
        </Link>
        <div style={{ borderTop: '1px solid #f1f5f9', marginTop: '0.25rem' }}>
          <Logout onAfterLogout={closeDropdown} />
        </div>
      </div>
    </div>
  );
};

export default AccountDropdown;
