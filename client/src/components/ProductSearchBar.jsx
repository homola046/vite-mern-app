import { FiSearch } from 'react-icons/fi';

const ProductSearchBar = ({ search, setSearch }) => {
  return (
    <div style={{ position: 'relative', flex: '1 1 280px' }}>
      <FiSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search precision electrical instruments..."
        style={{
          width: '100%',
          padding: '0.7rem 1rem 0.7rem 2.6rem',
          border: '1px solid #cbd5e1',
          borderRadius: '4px',
          fontSize: '0.95rem',
          backgroundColor: '#ffffff',
          color: '#0f172a',
          outline: 'none',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
};

export default ProductSearchBar;
