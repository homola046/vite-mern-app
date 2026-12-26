import { useState, useMemo } from 'react';

import productsData from '../data/products.json';

import { Wrapper } from '../layout/Wrapper';

import ProductMenu from '../components/ProductMenu';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('default');

  const categories = useMemo(() => {
    return [...new Set(productsData.map((p) => p.category))];
  }, []);

  const filteredProducts = useMemo(() => {
    let result = productsData.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());
      const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
      return matchesSearch && matchesCat;
    });

    if (sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') result.sort((a, b) => b.raating - a.raating);

    return result;
  }, [search, selectedCategory, sortBy]);

  return (
    <Wrapper>
        <div>
            <div style={{ marginBottom: '1.75rem' }}>
                <h1 style={{ margin: '0 0 0.4rem 0', color: '#0f172a', fontSize: '2rem' }}>
                Electrical Engineering Catalog
                </h1>
                <p style={{ margin: 0, color: '#64748b' }}>
                Select from our exclusive range of laboratory, measurement, and high-fidelity audio equipment.
                </p>
            </div>

            <ProductMenu
                search={search}
                setSearch={setSearch}
                categories={categories}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
                sortBy={sortBy}
                setSortBy={setSortBy}
            />

            {filteredProducts.length === 0 ? (
                <div style={{
                  textAlign: 'center',
                  padding: '4rem',
                  backgroundColor: '#ffffff',
                  borderRadius: '8px',
                  border: '1px solid #e2e8f0'
                }}>
                <p style={{ color: '#64748b', fontSize: '1.1rem' }}>
                    No instruments match your current filter criteria.
                </p>
                </div>
            ) : (
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '1.75rem'
                }}>
                {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
                </div>
            )}
            </div>
    </Wrapper>
  );
};

export default Products;
