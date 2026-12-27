import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

import { Wrapper } from '../layout/Wrapper';

import CartItem from '../components/CartItem';

import { FiShoppingBag, FiArrowLeft } from 'react-icons/fi';
import toast from 'react-hot-toast';

const Cart = () => {
  const { items, totalItems, totalCount, clearCart } = useCart();

  const handleCheckout = () => {
    toast.success('Your order has been received for processing. Thank you for your patronage!');
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)'
      }}>
        <FiShoppingBag size={48} color="#94a3b8" style={{ marginBottom: '1rem' }} />
        <h2 style={{ color: '#0f172a', margin: '0 0 0.5rem 0' }}>Your Shopping Cart is Empty</h2>
        <p style={{ color: '#64748b', marginBottom: '1.75rem' }}>
          Browse our catalog of precision electrical engineering instruments.
        </p>
        <Link
          to="/products"
          style={{
            backgroundColor: '#0f172a',
            color: '#c5a059',
            padding: '0.85rem 1.75rem',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: '700'
          }}
        >
          Go to Catalog
        </Link>
      </div>
    );
  }

  return (
    <Wrapper>
        <div>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '1.75rem',
                flexWrap: 'wrap',
                gap: '1rem'
            }}>
                <div>
                <h1 style={{ margin: '0 0 0.3rem 0', color: '#0f172a', fontSize: '1.85rem' }}>
                    Shopping Cart
                </h1>
                <p style={{ margin: 0, color: '#64748b' }}>
                    Total of {totalCount} item(s) ready for dispatch
                </p>
                </div>
                <button
                  onClick={clearCart}
                  style={{
                      background: 'none',
                      border: '1px solid #dc2626',
                      color: '#dc2626',
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontWeight: '600'
                  }}
                >
                  Clear Cart
                </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
                <div>
                {items.map((item) => (
                    <CartItem key={item.id} item={item} />
                ))}
                </div>

                <div style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  padding: '2rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '1.5rem',
                  boxShadow: '0 4px 12px rgba(15, 23, 42, 0.04)'
                }}>
                <Link
                    to="/products"
                    style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#475569',
                    textDecoration: 'none',
                    fontWeight: '600'
                    }}
                >
                    <FiArrowLeft /> Continue Shopping
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                    <div>
                    <span style={{ display: 'block', fontSize: '0.82rem', color: '#64748b' }}>
                        Total Amount Due
                    </span>
                    <span style={{ fontSize: '1.75rem', fontWeight: '800', color: '#0f172a' }}>
                        ${totalItems.toLocaleString('en-US')}
                    </span>
                    </div>
                    <button
                    onClick={handleCheckout}
                    style={{
                        backgroundColor: '#0f172a',
                        color: '#c5a059',
                        border: 'none',
                        padding: '0.95rem 2.2rem',
                        borderRadius: '4px',
                        fontSize: '1rem',
                        fontWeight: '700',
                        cursor: 'pointer'
                    }}
                    >
                      Submit Binding Order
                    </button>
                </div>
                </div>
            </div>
            </div>
    </Wrapper>
  );
};

export default Cart;
