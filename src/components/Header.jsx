import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartCount, cartTotal }) => {
  console.log('Header - cartCount:', cartCount, 'cartTotal:', cartTotal);
  
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  // Generate random particle positions
  const particles = Array.from({ length: 5 }).map((_, i) => {
    const translateX = Math.random() * 100 - 50;
    const translateY = Math.random() * 100 - 50;
    return { translateX, translateY, delay: 0.5 + i * 0.1 };
  });

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">
          <i className="bi bi-stars me-2"></i>
          NEO-BHARAT
          <span className="holographic-text" style={{ fontSize: '0.6em', marginLeft: '10px' }}>
            FUTURE COMMERCE
          </span>
        </Link>
        
        <div className="d-flex align-items-center gap-4">
          <div className="cart-total-display d-none d-md-flex">
            <div className="d-flex flex-column">
              <span className="small text-white-50">TOTAL</span>
              <span className="fw-bold fs-5 text-white">
                {formatPrice(cartTotal)}
              </span>
            </div>
          </div>
          
          <Link to="/cart" className="cart-icon position-relative">
            <i className="bi bi-cart3"></i>
            {cartCount > 0 && (
              <>
                <span className="cart-count">
                  {cartCount}
                </span>
                <div className="position-absolute top-0 start-0 w-100 h-100">
                  {particles.map((particle, i) => (
                    <div 
                      key={i}
                      className="position-absolute rounded-circle particle"
                      style={{
                        width: '3px',
                        height: '3px',
                        background: 'var(--neon-accent)',
                        top: '30%',
                        left: '30%',
                        animation: `particleFloat ${particle.delay}s ease-out forwards`,
                        '--translate-x': `${particle.translateX}px`,
                        '--translate-y': `${particle.translateY}px`
                      }}
                    />
                  ))}
                </div>
              </>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;