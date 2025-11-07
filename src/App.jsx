import React, { useState } from 'react';
import Cart from './components/cart.jsx';
import CartDetails from './components/cartDetails.jsx';
import './App.css';

const App = () => {
  const [cartItems, setCartItems] = useState([]);
  const [addedProducts, setAddedProducts] = useState({});

  const handleCart = (item, productId) => {
    setCartItems([...cartItems, { ...item, productId }]);
    setAddedProducts({ ...addedProducts, [productId]: true });
  };

  const handleRemoveItem = (index, productId) => {
    const updatedCart = cartItems.filter((_, i) => i !== index);
    setCartItems(updatedCart);
    
    // Check if this product still exists in the updated cart
    const productStillInCart = updatedCart.some(item => item.productId === productId);
    
    if (!productStillInCart) {
      const newAddedProducts = { ...addedProducts };
      delete newAddedProducts[productId];
      setAddedProducts(newAddedProducts);
    }
  };

  return (
    <div className="main-cart">
      
      {/* 🛒 Left Sidebar (Cart Items - one after another) */}
      <div className="cart-sec">
        <h2 style={{ textAlign: 'center', marginTop: '20px' }}>Your Cart</h2>
        <CartDetails cartItems={cartItems} onRemoveItem={handleRemoveItem} />
      </div>

      {/* 🛍️ Right Section (Products - row wise) */}
      <div className="cart-details">
        <Cart onAddToCart={handleCart} addedProducts={addedProducts} />
      </div>

    </div>
  );
};

export default App;
