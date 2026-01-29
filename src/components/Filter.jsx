
import React, { useState } from 'react';

const Filter = ({ categories, onFilterChange, onPriceFilterChange }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 20000 });

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    onFilterChange(category === 'All' ? '' : category);
  };

  const handlePriceChange = (e) => {
    const { name, value } = e.target;
    const newRange = { ...priceRange, [name]: parseInt(value) };
    setPriceRange(newRange);
    onPriceFilterChange(newRange);
  };

  const handleReset = () => {
    setSelectedCategory('All');
    setPriceRange({ min: 0, max: 20000 });
    onFilterChange('');
    onPriceFilterChange({ min: 0, max: 20000 });
  };

  return (
    <div className="filter-container mb-5">
      <div className="mb-4">
        <h4 className="text-white mb-3">Categories</h4>
        <div className="d-flex flex-wrap gap-2">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => handleCategoryClick(category)}
              className={`filter-btn ${selectedCategory === category ? 'active' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="price-filter-section">
        <h4 className="text-white mb-3">Price Range</h4>
        <div className="row align-items-center">
          <div className="col-md-8">
            <div className="range-slider mb-3">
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
          </div>
          <div className="col-md-4">
            <div className="price-inputs d-flex align-items-center gap-3">
              <div className="input-group">
                <span className="input-group-text">₹</span>
                <input
                  type="number"
                  className="form-control"
                  value={priceRange.min}
                  onChange={(e) => handlePriceChange({
                    target: { name: 'min', value: e.target.value }
                  })}
                  min="0"
                  max={priceRange.max}
                />
              </div>
              <span className="text-white">to</span>
              <div className="input-group">
                <span className="input-group-text">₹</span>
                <input
                  type="number"
                  className="form-control"
                  value={priceRange.max}
                  onChange={(e) => handlePriceChange({
                    target: { name: 'max', value: e.target.value }
                  })}
                  min={priceRange.min}
                  max="20000"
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div className="price-badge">
            ₹{priceRange.min.toLocaleString()} - ₹{priceRange.max.toLocaleString()}
          </div>
          <button 
            className="btn-reset"
            onClick={handleReset}
          >
            <i className="bi bi-arrow-clockwise me-2"></i>
            Reset Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default Filter;