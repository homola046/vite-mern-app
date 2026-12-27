import { Link } from 'react-router-dom';

import icon from '../../assets/logo/navbar-logo.png';

export default function Logo() {
  return (
    <Link to="/" style={{
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src={icon} alt='Logo icon' />
        <h1 style={{ color: '#0f172a', fontSize: '20px', marginTop:'3px', textDecoration:'none' }}>UNDERCODE Artist</h1>
      </div>
    </Link>
  );
}
