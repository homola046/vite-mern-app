import { FiMenu, FiX } from 'react-icons/fi';

const Hamburger = ({ isOpen, toggle }) => {
  return (
    <button
      onClick={toggle}
      aria-label="Toggle Menu"
      style={{
        background: 'none',
        border: '1px solid #334155',
        borderRadius: '4px',
        color: '#c5a059',
        padding: '0.45rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
      }}
    >
      {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
    </button>
  );
};

export default Hamburger;
