import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';

const Cart = ({ cartItems, updateQuantity, removeFromCart, clearCart }) => {
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  // Calculate cart totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 2000 ? 0 : 99;
  const tax = subtotal * 0.18; // 18% GST
  const total = subtotal + shipping + tax;
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    setIsProcessing(true);
    
    // Simulate processing delay
    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutSuccess(true);
      
      // Simulate success message display
      setTimeout(() => {
        setShowCheckoutModal(true);
      }, 300);
    }, 1500);
  };

  const handleCloseModal = () => {
    setShowCheckoutModal(false);
    setCheckoutSuccess(false);
    if (clearCart) {
      clearCart();
    }
  };

  // Empty cart state
  if (cartItems.length === 0 && !checkoutSuccess) {
    return (
      <div className="container py-5">
        <div className="empty-state">
          <i className="bi bi-cart-x empty-state-icon"></i>
          <h2 className="text-white">Your Cart is Empty</h2>
          <p className="text-white">
            Add some amazing Indian products to your cart! Explore our collection of authentic spices, clothing, and handicrafts.
          </p>
          <Link to="/" className="btn btn-primary btn-lg">
            <i className="bi bi-arrow-left me-2"></i>
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  // Order placed successfully state
  if (checkoutSuccess && cartItems.length === 0) {
    return (
      <div className="container py-5">
        <div className="empty-state">
          <div className="success-animation">
            <i className="bi bi-check-circle-fill success-icon"></i>
            <div className="success-circle"></div>
          </div>
          <h2 className="text-white">Order Placed Successfully!</h2>
          <p className="text-white">
            Thank you for your purchase. Your order #{Math.floor(Math.random() * 1000000)} has been confirmed.
          </p>
          <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center">
            <Link to="/" className="btn btn-primary btn-lg">
              <i className="bi bi-house me-2"></i>
              Continue Shopping
            </Link>
            <button className="btn btn-outline-primary btn-lg">
              <i className="bi bi-receipt me-2"></i>
              View Order Details
            </button>
          </div>
          <div className="mt-4">
            <div className="alert alert-success border-0" style={{ 
              background: 'rgba(0, 255, 157, 0.1)', 
              border: '1px solid rgba(0, 255, 157, 0.3)',
              maxWidth: '600px',
              margin: '0 auto'
            }}>
              <div className="d-flex align-items-center">
                <i className="bi bi-info-circle-fill me-3 fs-4"></i>
                <div>
                  <h5 className="mb-1">What's Next?</h5>
                  <p className="mb-0">You'll receive an order confirmation email shortly with tracking information.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fade-in">
      {showCheckoutModal && (
        <div className="modal-overlay" onClick={handleCloseModal}>
          <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <i className="bi bi-check-circle-fill text-success fs-1"></i>
              <h3>Order Confirmed!</h3>
            </div>
            <div className="modal-body">
              <p className="lead">Thank you for your purchase!</p>
              <p>Your order has been successfully placed and is being processed.</p>
              
              <div className="order-summary">
                <h5>Order Details:</h5>
                <div className="order-item">
                  <span>Order ID:</span>
                  <span className="fw-bold">#ORD{Math.floor(Math.random() * 1000000)}</span>
                </div>
                <div className="order-item">
                  <span>Total Amount:</span>
                  <span className="fw-bold">{formatPrice(total)}</span>
                </div>
                <div className="order-item">
                  <span>Items:</span>
                  <span className="fw-bold">{totalItems} items</span>
                </div>
              </div>
              
              <div className="alert alert-info mt-3">
                <i className="bi bi-envelope me-2"></i>
                A confirmation email has been sent to your registered email address.
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={handleCloseModal} className="btn btn-primary">
                <i className="bi bi-house me-2"></i>
                Continue Shopping
              </button>
              <button className="btn btn-outline-primary">
                <i className="bi bi-receipt me-2"></i>
                View Order Details
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="row">
        <div className="col-lg-8">
          <div className="cart-container mb-4">
            <div className="cart-header">
              <h1 className="cart-title text-white">
                <i className="bi bi-cart3 me-2"></i>
                Your Shopping Cart ({totalItems} items)
              </h1>
              <Link to="/" className="btn btn-outline-primary">
                <i className="bi bi-arrow-left me-2"></i>
                Continue Shopping
              </Link>
            </div>

            {cartItems.map(item => (
              <div key={item.id} className="mb-3">
                <CartItem
                  item={item}
                  onUpdateQuantity={updateQuantity}
                  onRemove={removeFromCart}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-4">
          <div className="cart-summary sticky-top" style={{ top: '120px' }}>
            <h3 className="summary-header text-white">
              <i className="bi bi-receipt me-2"></i>
              Order Summary
            </h3>
            
            <div className="summary-item">
              <span className="text-white">Subtotal ({totalItems} items)</span>
              <span className="text-white fw-bold">{formatPrice(subtotal)}</span>
            </div>
            
            <div className="summary-item">
              <span className="text-white">Shipping</span>
              <span className="text-white">
                {shipping === 0 ? (
                  <span className="text-success fw-bold">FREE</span>
                ) : (
                  formatPrice(shipping)
                )}
              </span>
            </div>
            
            <div className="summary-item">
              <span className="text-white">GST (18%)</span>
              <span className="text-white">{formatPrice(tax)}</span>
            </div>
            
            <div className="summary-item mt-4 pt-3 border-top border-white">
              <span className="fw-bold h5 text-white">Total Amount</span>
              <span className="summary-total">{formatPrice(total)}</span>
            </div>

     
            {subtotal < 2000 && (
              <div className="alert alert-info mt-3 border-0" 
                   style={{ 
                     background: 'rgba(0, 184, 255, 0.1)', 
                     border: '1px solid rgba(0, 184, 255, 0.3)',
                     borderRadius: '12px'
                   }}>
                <i className="bi bi-info-circle me-2"></i>
                Add ₹{2000 - subtotal} more for free shipping!
              </div>
            )}

    
            <button 
              className="btn btn-checkout"
              onClick={handleCheckout}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  PROCESSING...
                </>
              ) : (
                <>
                  <i className="bi bi-lock-fill me-2"></i>
                  Proceed to Secure Checkout
                </>
              )}
            </button>

            <div className="mt-4">
              <p className="small text-white mb-2">
                <i className="bi bi-credit-card me-2"></i>
                We accept:
              </p>
              <div className="d-flex gap-2 mb-3">
                <span className="payment-icon">
                  <i className="bi bi-credit-card-2-front"></i>
                </span>
                <span className="payment-icon">
                  <i className="bi bi-paypal"></i>
                </span>
                <span className="payment-icon">
                  <i className="bi bi-google"></i>
                </span>
                <span className="payment-icon">
                  <i className="bi bi-bank"></i>
                </span>
              </div>
            </div>

            <div className="mt-4">
              <div className="form-check mb-3">
                <input className="form-check-input" type="checkbox" id="gift" />
                <label className="form-check-label text-white" htmlFor="gift">
                  <i className="bi bi-gift me-2"></i>
                  This order contains a gift
                </label>
              </div>
              
              <div className="mt-3">
                <p className="small text-white mb-2">
                  <i className="bi bi-shield-check me-2 text-success"></i>
                  Secure SSL encrypted payment
                </p>
                <p className="small text-white mb-2">
                  <i className="bi bi-arrow-repeat me-2 text-primary"></i>
                  7-day return policy
                </p>
                <p className="small text-white mb-0">
                  <i className="bi bi-truck me-2 text-warning"></i>
                  2-4 business days delivery
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(10, 10, 15, 0.95);
          backdrop-filter: blur(10px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.3s ease;
        }
        
        .checkout-modal {
          background: rgba(25, 27, 42, 0.98);
          border: 2px solid var(--neon-primary);
          border-radius: 25px;
          padding: 2.5rem;
          max-width: 500px;
          width: 90%;
          animation: slideUp 0.4s ease;
          box-shadow: 0 0 50px rgba(0, 255, 157, 0.3);
          backdrop-filter: blur(20px);
        }
        
        .modal-header {
          text-align: center;
          margin-bottom: 2rem;
        }
        
        .modal-header h3 {
          color: var(--neon-primary);
          font-weight: 800;
          margin-top: 1rem;
          font-size: 2rem;
        }
        
        .modal-body {
          color: #e0e0e0;
          text-align: center;
          margin-bottom: 2rem;
        }
        
        .modal-body .lead {
          font-size: 1.3rem;
          color: #ffffff;
          margin-bottom: 1rem;
        }
        
        .order-summary {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 15px;
          padding: 1.5rem;
          margin: 1.5rem 0;
          border: 1px solid rgba(0, 255, 157, 0.2);
        }
        
        .order-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.8rem;
          padding-bottom: 0.8rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        .order-item:last-child {
          border-bottom: none;
          margin-bottom: 0;
          padding-bottom: 0;
        }
        
        .modal-footer {
          display: flex;
          gap: 1rem;
          justify-content: center;
        }
        
        .modal-footer .btn {
          flex: 1;
          padding: 0.875rem 1.5rem;
        }
        
        .success-animation {
          position: relative;
          margin-bottom: 2rem;
        }
        
        .success-icon {
          font-size: 5rem;
          color: var(--neon-primary);
          animation: scaleIn 0.5s ease;
        }
        
        .success-circle {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 120px;
          height: 120px;
          border: 3px solid var(--neon-primary);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        
        .payment-icon {
          background: rgba(255, 255, 255, 0.1);
          width: 40px;
          height: 40px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #ffffff;
          font-size: 1.2rem;
          transition: all 0.3s ease;
        }
        
        .payment-icon:hover {
          background: rgba(0, 255, 157, 0.2);
          transform: translateY(-2px);
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes scaleIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          70% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes pulse {
          0%, 100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 0.7;
          }
          50% {
            transform: translate(-50%, -50%) scale(1.1);
            opacity: 1;
          }
        }
        
        @media (max-width: 768px) {
          .checkout-modal {
            padding: 1.5rem;
            width: 95%;
          }
          
          .modal-footer {
            flex-direction: column;
          }
          
          .modal-footer .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Cart;