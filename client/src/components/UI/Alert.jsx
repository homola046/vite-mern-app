import { FiCheckCircle } from 'react-icons/fi';

const Alert = ({ message }) => {
  if (!message) return null;
  return (
    <div style={{
      backgroundColor: '#f0fdf4',
      color: '#15803d',
      width: '100%',
      borderLeft: '4px solid #16a34a',
      padding: '1rem 1.25rem',
      margin: '1rem auto',
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      boxShadow: '0 2px 6px rgba(0,0,0,0.05)',
    }}>
      <FiCheckCircle size={20} />
      <span style={{ fontWeight: '500' }}>{message}</span>
    </div>
  );
};

export default Alert;
