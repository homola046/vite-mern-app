import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import { useApp } from '../context/AppContext';
import { useCart } from '../context/CartContext';

import Loader from './UI/Loader';

import { FiStar, FiShoppingCart } from 'react-icons/fi';

const ProductCard = ({ product }) => {
  const { showToast } = useApp();
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(true);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    showToast('cartsuccess', `${product.name} was added to cart!`);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <div style={{
      background: '#f8fafc',
      border: '1px dashed #999',
      borderRadius: '6px',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
    }}>
      <div style={{ position: 'relative' }}>
        {product.badge && (
          <span style={{
            position: 'absolute',
            top: '12px',
            left: '12px',
            background: '#0f172a',
            color: '#b45309',
            padding: '5px 10px',
            fontSize: '12px',
            letterSpacing: '0.5px',
            borderRadius: '3px',
            textTransform: 'uppercase',
          }}>
            {product.badge}
          </span>
        )}
        <Link to={`/products/${product.id}`}>
            {!imgLoaded ? (
                <Loader text="Loading image..." />
            ) : (
                <img
                    src={product.image}
                    alt={product.name}
                    onLoad={() => setImgLoaded(true)}
                    style={{ width: '100%', height: '210px', objectFit: 'cover', display: 'block', borderBottom: '1px dashed brown', cursor: 'pointer' }} 
                />
            )}
        </Link>
      </div>

      <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
            <span style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase' }}>
              {product.category}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', fontWeight: '700', color: '#b45309' }}>
              <FiStar fill="#f59e0b" color="#f59e0b" size={14} /> {product.raating}
            </span>
          </div>
          <Link to={`/products/${product.id}`} style={{ textDecoration: 'none', color: '#0f172a' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem', fontWeight: '500' }}>{product.name}</h3>
          </Link>
          <p style={{ margin: '0 0 1.25rem 0', fontSize: '13px', color: '#475569', lineHeight: '1.5' }}>
            {product.description.slice(0, 88)}...
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
          <span style={{ fontSize: '1.15rem', fontWeight: '500', color: '#0f172a' }}>
            €{product.price.toLocaleString('en-US')}
          </span>
          <button
            onClick={handleAdd}     
            disabled={added}      
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              background: '#b45309',
              color: '#fff',
              border: 'none',
              padding: '0.55rem 0.95rem',
              borderRadius: '4px',
              fontSize: '0.85rem',
              fontWeight: '500',
              cursor: 'pointer',
            }}
          >
            {added ? 
              <span style={{ color: 'fff', display: 'flex', alignItems: 'center', gap:'5px' }}>
                <FiShoppingCart size={15} /> Adds to Cart!
              </span> 
              : 
              <span style={{ color: '#fff', display: 'flex', alignItems: 'center', gap:'5px' }}>
                <FiShoppingCart size={15} /> Add to Cart
              </span>
            }
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
