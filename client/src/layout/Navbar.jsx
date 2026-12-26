import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import CartButton from '../components/CartButton';
import AccountButton from '../components/AccountButton';
import NavLinks from './NavLinks';

import { FaSignOutAlt } from 'react-icons/fa';

import '../styles/Navbar.css'
export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className='navbar'>
      <div className='navbar-links'>
        <NavLinks />
      </div>
      {user && (
        <CartButton />
      )}
      <AccountButton />
    </nav>
  );
}