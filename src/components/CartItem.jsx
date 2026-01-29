import React from 'react';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="cart-item">
      <div className="row align-items-center">
        <div className="col-md-2 col-3">
          <img 
            src={item.image} 
            alt={item.name}
            className="img-fluid rounded"
            style={{ height: '80px', objectFit: 'cover' }}
          />
        </div>
        
        <div className="col-md-5 col-9">
          <h6 className="mb-1 text-white">{item.name}</h6>
          <p className="small text-white mb-0">{item.description}</p>
          <p className="small text-white mb-0">Category: {item.category}</p>
        </div>
        
        <div className="col-md-2 col-6 mt-3 mt-md-0">
          <div className="quantity-controls">
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => onUpdateQuantity(item.id, -1)}
            >
              <i className="bi bi-dash"></i>
            </button>
            <span className="mx-2 text-white fw-bold">{item.quantity}</span>
            <button
              className="btn btn-sm btn-outline-primary"
              onClick={() => onUpdateQuantity(item.id, 1)}
            >
              <i className="bi bi-plus"></i>
            </button>
          </div>
        </div>
        
        <div className="col-md-2 col-3 mt-3 mt-md-0 text-end">
          <div className="text-white fw-bold">
            {formatPrice(item.price * item.quantity)}
          </div>
          <div className="small text-white">
            {formatPrice(item.price)} each
          </div>
        </div>
        
        <div className="col-md-1 col-3 mt-3 mt-md-0 text-end">
          <button
            className="btn btn-sm btn-danger"
            onClick={() => onRemove(item.id)}
            title="Remove item"
          >
            <i className="bi bi-trash"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;