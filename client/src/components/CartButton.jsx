import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

import { FiShoppingBag } from 'react-icons/fi';

const CartButton = () => {
  const { totalCount } = useCart();

  return (
    <Link to="/cart" style={{ position: 'relative', display: 'flex', alignItems: 'center', color: '#0F172A', textDecoration: 'none' }}>
      <FiShoppingBag size={22} />
      {totalCount > 0 && (
        <span style={{
          position: 'absolute',
          top: '-4px',
          right: '-6px',
          backgroundColor: '#c5a059',
          color: '#0f172a',
          fontSize: '0.72rem',
          fontWeight: '800',
          borderRadius: '50%',
          width: '19px',
          height: '19px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {totalCount}
        </span>
      )}
    </Link>
  );
};

export default CartButton;
