import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

function CartItem({ onContinueShopping, navigateToHome }) {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const parseCost = (costString) => parseFloat(costString.replace('$', '')) || 0;

  const calculateTotalAmount = () => {
    return cart.reduce((total, item) => total + (parseCost(item.cost) * item.quantity), 0).toFixed(2);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  return (
    <div className="cart-page">
      <nav className="navbar">
        <button onClick={navigateToHome}>Home</button>
        <button onClick={onContinueShopping}>Plants</button>
        <button className="active-nav">Cart 🛒</button>
      </nav>

      <div className="cart-container">
        <h2>Your Shopping Cart</h2>
        <h3 className="total-heading">Total Amount: ${calculateTotalAmount()}</h3>
        
        <div className="cart-list">
          {cart.map((item, index) => (
            <div className="cart-item-row" key={index}>
              <img className="cart-thumb" src={item.image} alt={item.name} />
              <div className="cart-details">
                <h4>{item.name}</h4>
                <p>Unit Price: {item.cost}</p>
                <div className="qty-controls">
                  <button onClick={() => handleDecrement(item)}>-</button>
                  <span className="qty-display">{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)}>+</button>
                </div>
                <p className="subtotal">Subtotal: ${(parseCost(item.cost) * item.quantity).toFixed(2)}</p>
                <button className="delete-btn" onClick={() => dispatch(removeItem(item.name))}>Delete</button>
              </div>
            </div>
          ))}
        </div>

        <div className="cart-action-buttons">
          <button className="continue-btn" onClick={onContinueShopping}>Continue Shopping</button>
          <button className="checkout-btn" onClick={() => alert('Checkout Coming Soon!')}>Checkout</button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
