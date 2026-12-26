import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiLogOut } from 'react-icons/fi';

const Logout = ({ onAfterLogout }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    if (onAfterLogout) onAfterLogout();
    navigate('/login');
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        width: '100%',
        padding: '0.65rem 1rem',
        backgroundColor: 'transparent',
        border: 'none',
        color: '#dc2626',
        fontSize: '0.9rem',
        fontWeight: '600',
        cursor: 'pointer',
        textAlign: 'left',
      }}
    >
      <FiLogOut /> Sign Out
    </button>
  );
};

export default Logout;
