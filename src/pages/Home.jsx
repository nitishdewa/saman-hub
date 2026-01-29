
import React, { useState, useMemo } from 'react';
import ProductCard from '../components/ProductCard';
import { indianProducts, categories } from '../data/products';

const Home = ({ addToCart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 20000 });

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };


  const handleCategoryFilter = (category) => {
    setSelectedCategory(category === selectedCategory ? '' : category);
  };

 
  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    setPriceRange(prev => ({
      ...prev,
      [name]: parseInt(value)
    }));
  };

  const handleReset = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setPriceRange({ min: 0, max: 20000 });
  };


  const filteredProducts = useMemo(() => {
    return indianProducts.filter(product => {
      const matchesSearch = searchTerm === '' || 
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === '' || 
        product.category === selectedCategory;
      

      const matchesPrice = product.price >= priceRange.min && 
        product.price <= priceRange.max;
      
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [searchTerm, selectedCategory, priceRange]);


  const totalProducts = filteredProducts.length;
  const totalValue = filteredProducts.reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="fade-in">

      <section className="hero-section">
        <h1 className="hero-title">Discover Authentic Indian Products</h1>
        <p className="hero-subtitle">
          From traditional spices to modern handicrafts, explore the best of India's heritage.
        </p>
      </section>

      <div className="search-container">
        <i className="bi bi-search search-icon"></i>
        <input
          type="text"
          className="search-box"
          placeholder="Search for products..."
          value={searchTerm}
          onChange={handleSearch}
        />
        {searchTerm && (
          <div className="clear-search" onClick={() => setSearchTerm('')}>
            <i className="bi bi-x-lg"></i>
          </div>
        )}
      </div>


      <div className="filter-section">
        <h3>Filter by Category</h3>
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-4">
          <button
            className={`filter-btn ${selectedCategory === '' ? 'active' : ''}`}
            onClick={() => handleCategoryFilter('')}
          >
            All Products
          </button>
          {categories.filter(cat => cat !== 'All').map(category => (
            <button
              key={category}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
              onClick={() => handleCategoryFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <h3>Filter by Price</h3>
        <div className="price-filter">
          <div className="range-slider">
            <input
              type="range"
              className="form-range"
              min="0"
              max="20000"
              step="100"
              name="min"
              value={priceRange.min}
              onChange={handlePriceChange}
            />
            <input
              type="range"
              className="form-range"
              min="0"
              max="20000"
              step="100"
              name="max"
              value={priceRange.max}
              onChange={handlePriceChange}
            />
          </div>
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="input-group" style={{ maxWidth: '200px' }}>
              <span className="input-group-text">₹</span>
              <input
                type="number"
                className="form-control"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: parseInt(e.target.value) || 0 }))}
                min="0"
                max="20000"
              />
            </div>
            <span className="mx-3 text-white">to</span>
            <div className="input-group" style={{ maxWidth: '200px' }}>
              <span className="input-group-text">₹</span>
              <input
                type="number"
                className="form-control"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: parseInt(e.target.value) || 20000 }))}
                min="0"
                max="20000"
              />
            </div>
          </div>
          <div className="text-center mt-4">
            <button className="btn-reset" onClick={handleReset}>
              <i className="bi bi-arrow-clockwise me-2"></i>
              Reset All Filters
            </button>
          </div>
        </div>
      </div>

  
      <div className="stats-section">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">{totalProducts}</div>
            <div className="stat-label">Products Found</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{categories.length - 1}</div>
            <div className="stat-label">Categories</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">₹{totalValue.toLocaleString()}</div>
            <div className="stat-label">Total Value</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">10</div>
            <div className="stat-label">Total Products</div>
          </div>
        </div>
      </div>

  
      {filteredProducts.length > 0 ? (
        <div className="row">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <i className="bi bi-search empty-state-icon"></i>
          <h2>No Products Found</h2>
          <p>Try adjusting your search or filter to find what you're looking for.</p>
          <button className="btn btn-primary btn-lg" onClick={handleReset}>
            <i className="bi bi-arrow-clockwise me-2"></i>
            Reset Filters
          </button>
        </div>
      )}
    </div>
  );
};

export default Home;