import { Link } from 'react-router-dom';

import icon from '../../assets/logo/logo.jpg';

export default function Logo() {
  return (
    <Link to="/" style={{
      display: 'flex',
      alignItems: 'center'
    }}>
      <img src={icon} alt='Logo icon' style={{ height: '45px' }} />
    </Link>
  );
}
