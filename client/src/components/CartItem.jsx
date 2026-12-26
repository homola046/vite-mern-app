import { FiTrash2, FiPlus, FiMinus } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '1.25rem',
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '6px',
      marginBottom: '1rem',
      flexWrap: 'wrap',
      gap: '1rem',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flex: '1 1 250px' }}>
        <img
          src={item.image}
          alt={item.name}
          style={{ width: '75px', height: '75px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #f1f5f9' }}
        />
        <div>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.5px' }}>
            {item.category}
          </span>
          <h4 style={{ margin: '0.2rem 0', color: '#0f172a', fontSize: '1.05rem' }}>{item.name}</h4>
          <p style={{ margin: 0, fontWeight: '700', color: '#c5a059' }}>€{item.price.toLocaleString('en-US')}</p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          style={{ padding: '0.4rem', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', borderRadius: '4px', cursor: 'pointer' }}
        >
          <FiMinus size={14} />
        </button>
        <span style={{ fontWeight: '700', minWidth: '24px', textAlign: 'center', color: '#0f172a' }}>{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          style={{ padding: '0.4rem', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', borderRadius: '4px', cursor: 'pointer' }}
        >
          <FiPlus size={14} />
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <span style={{ fontWeight: '700', fontSize: '1.05rem', color: '#0f172a', minWidth: '100px', textAlign: 'right' }}>
          €{(item.price * item.quantity).toLocaleString('en-US')}
        </span>
        <button
          onClick={() => removeItem(item.id)}
          style={{ background: 'none', border: 'none', color: '#dc2626', cursor: 'pointer', padding: '0.4rem' }}
          title="Remove item"
        >
          <FiTrash2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
