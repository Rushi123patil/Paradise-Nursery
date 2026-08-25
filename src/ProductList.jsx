import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import './ProductList.css'; // Add grid/layout styling here

function ProductList({ navigateToCart, navigateToHome }) {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  
  const totalItemsCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  // 3 categories with 6 unique plants each
  const categories = [
    {
      name: "Air Purifying",
      plants: [
        { name: "Snake Plant", image: "https://unsplash.com", cost: "$15" },
        { name: "Spider Plant", image: "https://unsplash.com", cost: "$12" },
        { name: "Peace Lily", image: "https://unsplash.com", cost: "$18" },
        { name: "Boston Fern", image: "https://unsplash.com", cost: "$14" },
        { name: "Aloe Vera", image: "https://unsplash.com", cost: "$10" },
        { name: "English Ivy", image: "https://unsplash.com", cost: "$16" }
      ]
    },
    {
      name: "Aromatic",
      plants: [
        { name: "Lavender", image: "https://unsplash.com", cost: "$20" },
        { name: "Jasmine", image: "https://unsplash.com", cost: "$22" },
        { name: "Rosemary", image: "https://unsplash.com", cost: "$11" },
        { name: "Mint", image: "https://unsplash.com", cost: "$8" },
        { name: "Basil", image: "https://unsplash.com", cost: "$9" },
        { name: "Thyme", image: "https://unsplash.com", cost: "$10" }
      ]
    },
    {
      name: "Low Maintenance",
      plants: [
        { name: "Cast Iron Plant", image: "https://unsplash.com", cost: "$25" },
        { name: "Pothos", image: "https://unsplash.com", cost: "$13" },
        { name: "ZZ Plant", image: "https://unsplash.com", cost: "$19" },
        { name: "Jade Plant", image: "https://unsplash.com", cost: "$15" },
        { name: "Chinese Evergreen", image: "https://unsplash.com", cost: "$17" },
        { name: "Succulent Mix", image: "https://unsplash.com", cost: "$12" }
      ]
    }
  ];

  return (
    <div className="product-page">
      <nav className="navbar">
        <button onClick={navigateToHome}>Home</button>
        <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>Plants</button>
        <button onClick={navigateToCart}>Cart 🛒 ({totalItemsCount})</button>
      </nav>

      <div className="catalog-container">
        {categories.map((cat, idx) => (
          <div key={idx} className="category-block">
            <h2 className="category-title">{cat.name}</h2>
            <div className="plants-grid">
              {cat.plants.map((plant, pIdx) => {
                const alreadyInCart = cartItems.some(item => item.name === plant.name);
                return (
                  <div key={pIdx} className="plant-card">
                    <img src={plant.image} alt={plant.name} className="plant-img" />
                    <h3>{plant.name}</h3>
                    <p className="price">{plant.cost}</p>
                    <button 
                      className="add-to-cart-btn"
                      disabled={alreadyInCart}
                      onClick={() => dispatch(addItem(plant))}
                    >
                      {alreadyInCart ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
