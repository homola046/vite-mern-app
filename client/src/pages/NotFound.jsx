import { Link } from 'react-router-dom';
import { Wrapper } from '../layout/Wrapper';

import { FiAlertCircle, FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <Wrapper>
      <div style={{
        textAlign: 'center',
        padding: '5rem 2rem',
        backgroundColor: '#ffffff',
        borderRadius: '8px',
        border: '1px solid #e2e8f0',
        boxShadow: '0 4px 15px rgba(15, 23, 42, 0.04)',
        maxWidth: '640px',
        margin: '2rem auto'
      }}>
        <FiAlertCircle size={46} color="#c5a059" style={{ marginBottom: '0.75rem' }} />
        <h1 style={{ fontSize: '4.5rem', margin: '0 0 0.25rem 0', color: '#0f172a', fontWeight: '800', lineHeight: 1 }}>
          404
        </h1>
        <h2 style={{ margin: '0 0 1rem 0', color: '#0f172a', fontSize: '1.5rem' }}>
          Page Not Found
        </h2>
        <p style={{ color: '#64748b', marginBottom: '2rem', lineHeight: '1.6' }}>
          We apologize, but the requested section or instrument page does not exist in our showroom.
        </p>
        <Link
          to="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: '#0f172a',
            color: '#c5a059',
            padding: '0.85rem 1.75rem',
            borderRadius: '4px',
            textDecoration: 'none',
            fontWeight: '700'
          }}
        >
          <FiHome /> Return to Homepage
        </Link>
      </div>
    </Wrapper>
  );
};

export default NotFound;
