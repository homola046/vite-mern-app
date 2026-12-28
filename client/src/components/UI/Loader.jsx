import { ClipLoader } from 'react-spinners';

const Loader = ({ size = 42, text = '' }) => {

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '15px',
      padding: '40px 0'
    }}>
      <ClipLoader color="#0f172a" size={size} />
      {text && (
        <span style={{ color: '#0f172a', fontSize: '0.9rem', fontWeight: '500', letterSpacing: '0.4px' }}>
          {text}
        </span>
      )}
    </div>
  );
};

export default Loader;
