import { Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

import Header from './Header';
import Alert from '../components/UI/Alert';
import Spinner from '../components/UI/Spinner';
import { Toast } from '../components/UI/Toast';

const RootLayout = () => {
  const { toast, hideToast, loading } = useAuth();

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      backgroundColor: '#f8fafc',
      color: '#0f172a',
      fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif"
    }}>
      <Header />
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={hideToast}
        />
      )}

      <main style={{ flexGrow: 1, width: '100%', maxWidth: '1280px', margin: '0 auto' }}>
        {loading ? <Spinner fullPage={true} size={50} /> : <Outlet />}
      </main>

      <footer style={{
        backgroundColor: '#ffff',
        color: '#0f172a',
        borderTop: '1px dashed #999',
        padding: '1rem 1.5rem',
        textAlign: 'center',
        fontSize: '0.88rem'
      }}>
        <p style={{ margin: '0 0 0.4rem 0', color: '#0f172a', fontWeight: '600', letterSpacing: '0.8px' }}>
          UNDERCODE Artist &mdash; Precision Programming &amp; Bespoke Design
        </p>
        <p style={{ margin: 0 }}>{new Date().getFullYear()} UNDERCODE Artist. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default RootLayout;
