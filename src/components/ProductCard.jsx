import React, { useState, useRef } from 'react';

const ProductCard = ({ product, addToCart }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [showAddedEffect, setShowAddedEffect] = useState(false);
  const buttonRef = useRef(null);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    console.log('ProductCard: Button clicked for:', product.name);
    console.log('ProductCard: addToCart function exists:', !!addToCart);
    
    if (typeof addToCart !== 'function') {
      console.error('ERROR: addToCart is not a function!');
      return;
    }
    
    if (isAdding) return;
    
    setIsAdding(true);
    setShowAddedEffect(true);
    
    // Add ripple effect
    const button = buttonRef.current;
    if (button) {
      const ripple = document.createElement('span');
      const rect = button.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(0, 255, 157, 0.6);
        transform: scale(0);
        animation: ripple 0.6s linear;
        width: ${size}px;
        height: ${size}px;
        top: ${y}px;
        left: ${x}px;
      `;
      
      button.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    }
    
    // Add cart bounce effect
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
      cartIcon.classList.add('cart-bounce');
      setTimeout(() => cartIcon.classList.remove('cart-bounce'), 600);
    }
    
    // Call addToCart function
    console.log('ProductCard: Calling addToCart with:', product);
    try {
      addToCart(product);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
    
    // Reset states
    setTimeout(() => {
      setIsAdding(false);
    }, 300);
    
    setTimeout(() => {
      setShowAddedEffect(false);
    }, 1200);
  };
// src/components/ProductCard.jsx - Add this function
const handleImageError = (e) => {
  e.target.src = 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop';
  e.target.alt = 'Product image not available';
};

// Update the img tag in ProductCard.jsx:
<img 
  src={product.image} 
  className="product-img" 
  alt={product.name}
  loading="lazy"
  onError={handleImageError}  // Add this
  onLoad={(e) => {
    e.target.style.opacity = '1';
    e.target.classList.remove('loading');
  }}
  style={{ opacity: 0 }}
/>
  return (
    <div className="col-md-4 col-lg-3 mb-4 fade-in">
      <div className="product-card h-100">
        <div className="product-img-container position-relative">
          <img 
            src={product.image} 
            className="product-img" 
            alt={product.name}
            loading="lazy"
            onLoad={(e) => e.target.style.opacity = '1'}
          />
          <span className="product-category">
            {product.category}
          </span>
          
          {showAddedEffect && (
            <div className="added-effect">
              <div className="added-text">
                <i className="bi bi-check-circle-fill me-2"></i>
                ADDED!
              </div>
            </div>
          )}
        </div>
        
        <div className="product-content">
          <h3 className="product-title">{product.name}</h3>
          <p className="product-description">{product.description}</p>
          
          <div className="price-container">
            <div>
              <div className="product-price">{formatPrice(product.price)}</div>
              <small 
  className="tax-text" 
  style={{
    color: '#cccccc',
    fontSize: '0.8rem',
    fontWeight: '500',
    display: 'block',
    marginTop: '2px'
  }}
>
  Inclusive of all taxes
</small>
            </div>
            
            <button
              ref={buttonRef}
              onClick={handleAddToCart}
              className={`btn-add-to-cart ${isAdding ? 'adding' : ''}`}
              disabled={isAdding}
              style={{ position: 'relative', overflow: 'hidden' }}
            >
              {isAdding ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  ADDING...
                </>
              ) : (
                <>
                  <i className="bi bi-cart-plus me-2"></i>
                  ADD TO CART
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;