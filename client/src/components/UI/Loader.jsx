import { ClipLoader } from 'react-spinners';

const Loader = ({ size = 42, fullPage = false, text = '' }) => {
  const wrapperStyle = fullPage
    ? {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '60vh',
        width: '100%',
        gap: '1rem'
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '1.75rem',
        gap: '0.75rem'
      };

  return (
    <div style={wrapperStyle} role="status" aria-label="Loading">
      <ClipLoader color="#0f172a" size={size} />
      {text && (
        <span style={{ color: '#475569', fontSize: '0.9rem', fontWeight: '500', letterSpacing: '0.4px' }}>
          {text}
        </span>
      )}
    </div>
  );
};

export default Loader;
