import React, { useState } from 'react';
import './App.css';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './components/AboutUs';

function App() {
  const [view, setView] = useState('landing'); // views: 'landing', 'products', 'cart'

  if (view === 'landing') {
    return (
      <div className="landing-page">
        <h1 className="landing-title">Paradise Nursery</h1>
        <AboutUs />
        <button className="get-started-btn" onClick={() => setView('products')}>
          Get Started
        </button>
      </div>
    );
  }

  return (
    <div>
      {view === 'products' && (
        <ProductList 
          navigateToCart={() => setView('cart')} 
          navigateToHome={() => setView('landing')} 
        />
      )}
      {view === 'cart' && (
        <CartItem 
          onContinueShopping={() => setView('products')} 
          navigateToHome={() => setView('landing')}
        />
      )}
    </div>
  );
}

export default App;
