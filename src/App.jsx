import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Cart from './pages/Cart';
import './styles/App.css';

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  // Load cart from localStorage
  useEffect(() => {
    const savedCart = localStorage.getItem('bharatBazaarCart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        if (Array.isArray(parsedCart)) {
          setCartItems(parsedCart);
        }
      } catch (error) {
        console.error('Failed to parse cart data:', error);
        localStorage.removeItem('bharatBazaarCart');
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('bharatBazaarCart', JSON.stringify(cartItems));
  }, [cartItems]);

  // Debug cart changes
  useEffect(() => {
    console.log('App: Cart updated - Items:', cartItems.length, 'Total items:', 
      cartItems.reduce((sum, item) => sum + item.quantity, 0));
  }, [cartItems]);

  // Fixed addToCart function using useCallback to prevent re-renders
  const addToCart = useCallback((product) => {
    console.log('App: addToCart called for:', product.name);
    
    setCartItems(prevItems => {
      // Check if product already exists in cart
      const existingItemIndex = prevItems.findIndex(item => item.id === product.id);
      
      if (existingItemIndex >= 0) {
        // Update quantity of existing item
        const updatedItems = [...prevItems];
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: updatedItems[existingItemIndex].quantity + 1
        };
        console.log('App: Updated existing item. New quantity:', 
          updatedItems[existingItemIndex].quantity);
        return updatedItems;
      } else {
        // Add new item to cart
        const newItem = { 
          ...product, 
          quantity: 1 
        };
        const updatedItems = [...prevItems, newItem];
        console.log('App: Added new item to cart. Total items now:', updatedItems.length);
        return updatedItems;
      }
    });
  }, []);

  // Update quantity
  const updateQuantity = useCallback((productId, change) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item
      ).filter(item => item.quantity > 0)
    );
  }, []);

  // Remove item
  const removeFromCart = useCallback((productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  }, []);

  // Calculate cart stats
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  console.log('App: Rendering - Cart count:', cartCount, 'Cart total:', cartTotal);

  return (
    <Router>
      <div className="App">
        <Header cartCount={cartCount} cartTotal={cartTotal} />
        
        <main className="container py-4">
          {/* Debug console - remove in production */}
          <div style={{ display: 'none' }}>
            <div id="debug-console" className="alert alert-dark mb-3">
              <strong>Debug:</strong> Cart Items: {cartCount} | Total: ₹{cartTotal}
            </div>
          </div>
          
          <Routes>
            <Route 
              path="/" 
              element={<Home addToCart={addToCart} />} 
            />
            <Route 
              path="/cart" 
              element={
                <Cart
                  cartItems={cartItems}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                />
              } 
            />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="footer mt-5">
          <div className="container">
            <div className="row">
              <div className="col-md-4">
                <h5 className="footer-brand">NEO-BHARAT</h5>
                <p className="text-white">Future Commerce for Authentic Indian Products</p>
              </div>
              <div className="col-md-4">
                <h6 className="text-white mb-3">Quick Links</h6>
                <div className="footer-links">
                  <a href="/">Home</a>
                  <a href="/cart">Cart</a>
                  <a href="#">Products</a>
                  <a href="#">About Us</a>
                </div>
              </div>
              <div className="col-md-4">
                <h6 className="text-white mb-3">Contact Us</h6>
                <div className="footer-contact">
                  <p><i className="bi bi-envelope"></i> support@neobharat.com</p>
                  <p><i className="bi bi-telephone"></i> +91 98765 43210</p>
                  <p><i className="bi bi-geo-alt"></i> Mumbai, India</p>
                </div>
              </div>
            </div>
            <div className="text-center mt-4 pt-3 border-top border-white">
              <p className="text-white mb-0">© 2024 NEO-BHARAT. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
};

export default App;