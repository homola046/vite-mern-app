import ProductSearchBar from './ProductSearchBar';
import ProductsFilter from './ProductsFilter';

const ProductMenu = ({ search, setSearch, categories, selectedCategory, setSelectedCategory, sortBy, setSortBy }) => {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '1.25rem',
      flexWrap: 'wrap',
      backgroundColor: '#ffffff',
      padding: '1.25rem',
      borderRadius: '6px',
      border: '1px solid #e2e8f0',
      marginBottom: '2rem',
      boxShadow: '0 2px 8px rgba(15, 23, 42, 0.04)',
    }}>
      <ProductSearchBar search={search} setSearch={setSearch} />
      <ProductsFilter
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
    </div>
  );
};

export default ProductMenu;
