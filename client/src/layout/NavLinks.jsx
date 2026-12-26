import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const NavLinks = ({ onClickLink, vertical = false }) => {
  const { user } = useAuth();

  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#b45309' : '#0F172A',
    textDecoration: 'none',
    fontWeight: isActive ? '700' : '500',
    fontSize: vertical ? '1.15rem' : '0.95rem',
    letterSpacing: '0.4px',
    padding: vertical ? '0.75rem 0' : '0.25rem 0',
    borderBottom: !vertical && isActive ? '2px solid #b45309' : '2px solid transparent',
  });

  return (
    <nav style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', gap: vertical ? '0.75rem' : '1.75rem', alignItems: vertical ? 'flex-start' : 'center' }}>
      <NavLink to="/" onClick={onClickLink} style={linkStyle}>Home</NavLink>
      <NavLink to="/products" onClick={onClickLink} style={linkStyle}>Catalogue</NavLink>
      {user && <NavLink to="/dashboard" onClick={onClickLink} style={linkStyle}>Dashboard &amp; Journal</NavLink>}
      {user && <NavLink to="/users" onClick={onClickLink} style={linkStyle}>Members</NavLink>}
    </nav>
  );
};

export default NavLinks;
