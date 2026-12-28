import { Link } from 'react-router-dom';
import { Wrapper } from '../layout/Wrapper';

import { FiAlertCircle, FiHome } from 'react-icons/fi';

const NotFound = () => {
  return (
    <Wrapper>
      <div style={{
        textAlign: 'center',
        padding: '5rem 2rem',
        borderRadius: '8px',
        border: 'none',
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
            background: '#0f172a',
            color: '#fff',
            padding: '15px 20px',
            textDecoration: 'none',
            fontWeight: '500'
          }}
        >
          <FiHome /> Return to Homepage
        </Link>
      </div>
    </Wrapper>
  );
};

export default NotFound;
