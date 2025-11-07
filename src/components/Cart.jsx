import React, { useEffect, useState } from 'react'
import Product from './Product.jsx';
import axios from 'axios';
const Cart = ({ onAddToCart, addedProducts }) => {
  
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(()=>{
    const fetchProducts = async ()=>{
      try{
        const response = await axios.get('https://fakestoreapi.com/products');
        console.log('Fetched products:', response.data);
        setData(response.data);
        setLoading(false);
      }
      catch(err){
        console.error('Error fetching products:', err);
      }
    }
    fetchProducts();
  }, []);

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>{error}</div>;


  return (
    <div style={{ 
      display: 'flex', 
      flexWrap: 'wrap', 
      gap: '40px', 
      alignItems: 'flex-start',
      padding: '30px',
      justifyContent: 'flex-start'

    }}>
        {data.map((item) => (
           <Product 
             key={item.id} 
             id={item.id}
             url={item.image}
             price={item.price} 
             onAddToCart={onAddToCart}
             isAdded={addedProducts[item.id] || false}
           />
        ))}
    </div>
  )
}

export default Cart
