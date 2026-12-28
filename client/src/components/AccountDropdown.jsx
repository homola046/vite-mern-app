import { Link } from 'react-router-dom';

import Logout from './Logout';

const AccountDropdown = ({ user, closeDropdown }) => {
  return (
    <div style={{
      position: 'absolute',
      top: '60px',
      right: 0,
      width: '235px',
      background: '#f8fafc',
      border: '1px solid #bbb',
      borderRadius: '6px',
      zIndex: 1000,
      overflow: 'hidden',
    }}>
      <div style={{ padding: '15px' }}>
        <p style={{ margin: 0, fontWeight: '700', color: '#0f172a', fontSize: '0.9rem' }}>
          {user.name} {user.surname}
        </p>
        <p style={{ margin: 0, color: '#64748b', fontSize: '0.78rem', overflow: 'hidden', textOverflow: 'ellipsis' }}>
          {user.email}
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <Link
          to="/dashboard"
          onClick={closeDropdown}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 15px', textDecoration: 'none', color: '#334155', fontSize: '0.9rem' }}
        >
          Client Dashboard
        </Link>
        <Link
          to="/users"
          onClick={closeDropdown}
          style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '20px 15px', textDecoration: 'none', color: '#334155', fontSize: '0.9rem' }}
        >
          Registered Members
        </Link>
        <div style={{ borderTop: '1px solid #bbb', marginTop: '0.25rem' }}>
          <Logout onAfterLogout={closeDropdown} />
        </div>
      </div>
    </div>
  );
};

export default AccountDropdown;
