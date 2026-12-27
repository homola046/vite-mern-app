import { useState, useEffect } from 'react';

import { useParams, Link } from 'react-router-dom';
import productsData from '../data/products.json';

import { useCart } from '../context/CartContext';

import { Wrapper } from '../layout/Wrapper';
import Loader from '../components/UI/Loader';

import { FiArrowLeft, FiStar, FiShoppingCart, FiCheck } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const DetailProduct = () => {
  const { showAuthToast } = useAuth();
  const { id } = useParams();
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();
  const [imgLoaded, setImgLoaded] = useState(true);

  useEffect(() => {
    if (!imgLoaded) {
        setImgLoaded(true);
    } else {
        setImgLoaded(false);
    }
  }, []);

  const product = productsData.find((p) => String(p.id) === String(id));

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    showAuthToast('success', `${product.name} was added to cart!`);
    setTimeout(() => setAdded(false), 700);
  };

  if (!product) {
    return (
      <div style={{
        textAlign: 'center',
        padding: '4rem 2rem',
        background: '#fff',
        borderRadius: '8px',
      }}>
        <h2 style={{ color: '#0f172a', margin: '0 0 0.75rem 0' }}>Instrument Not Found</h2>
        <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>
          The requested equipment could not be located in our current catalog.
        </p>
        <Link
          to="/products"
          style={{
            backgroundColor: '#b45309',
            color: '#fff',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: '500'
          }}
        >
          <FiShoppingCart size={15} / > Return to Catalog
        </Link>
      </div>
    );
  }

  return (
    <Wrapper>
        <div>
            <Link
                to="/products"
                style={{
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                color: '#475569',
                textDecoration: 'none',
                fontWeight: '500',
                }}
            >
                <span style={{ display: 'flex', gap: '5px' }}><FiArrowLeft /> Back to Catalog Overview</span>
            </Link>

            <div style={{
                background: '#fff',
                border: '1px solid #999',
                borderRadius: '8px',
                padding: '10px',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                gap: '2.5rem',
                boxShadow: '0 8px 25px rgba(15, 23, 42, 0.06)'
            }}>
                <div style={{ width: '50%', position: 'relative' }}>
                {product.badge && (
                    <span style={{
                        position: 'absolute',
                        top: '12px',
                        left: '12px',
                        background: '#0f172a',
                        color: '#c5a059',
                        padding: '5px 10px',
                        fontSize: '12px',
                        letterSpacing: '0.5px',
                        borderRadius: '3px',
                        textTransform: 'uppercase',
                    }}>
                        {product.badge}
                    </span>
                )}
                {imgLoaded ? (
                        <Loader text="Loading image..." />
                ) : (
                    <img
                        src={product.image}
                        alt={product.name}
                        style={{
                            width: '100%',
                            minWidth: '280px',
                            objectFit: 'cover',
                            borderRadius: '6px',
                            border: '1px solid #f1f5f9',
                            display: 'block'
                        }}
                    />
                )}
                </div>

                <div style={{ width: '90%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                    <span style={{
                        color: '#c5a059',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        letterSpacing: '1px',
                        fontSize: '0.82rem'
                    }}>
                        {product.category}
                    </span>
                    <h1 style={{ margin: '0.5rem 0 1rem 0', fontSize: '20px', color: '#0f172a' }}>
                        {product.name}
                    </h1>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
                        <FiStar fill="#f59e0b" color="#f59e0b" size={18} style={{ marginBottom: '6px' }} /> 
                        <span style={{ fontWeight: '700', color: '#0f172a' }}>{product.rating} / 5.0</span>
                        <span style={{ color: '#64748b', fontSize: '0.9rem' }}>(Verified Engineer Rating)</span>
                    </div>

                    <p style={{ color: '#334155', fontSize: '13px', lineHeight: '1.75', marginBottom: '1rem' }}>
                        {product.description}
                    </p>

                    <ul style={{
                        listStyle: 'none',
                        padding: 0,
                        margin: '0 0 2rem 0',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.6rem',
                        color: '#475569',
                        fontSize: '12px'
                    }}>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiCheck color="#16a34a" /> In stock at our central showroom for immediate dispatch
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiCheck color="#16a34a" /> Includes individual factory calibration certificate
                    </li>
                    <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <FiCheck color="#16a34a" /> Covered by our 5-year extended Aurelia warranty
                    </li>
                    </ul>
                </div>

                <div style={{
                    borderTop: '1px solid #e2e8f0',
                    paddingTop: '1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <div>
                    <span style={{ display: 'block', fontSize: '0.8rem', color: '#64748b' }}>
                        Price incl. VAT
                    </span>
                    <span style={{ fontSize: '20px', fontWeight: '500', color: '#0f172a' }}>
                        ${product.price.toLocaleString('en-US')}
                    </span>
                    </div>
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
            </div>
    </Wrapper>
  );
};

export default DetailProduct;
