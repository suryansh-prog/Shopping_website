import React from 'react'
import './Css/Product.css';

const Product = ({ id, url, price, onAddToCart, isAdded }) => {
  return (
    <div>
      <div className='container'>
        <img src={url} alt="Product" style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '15px' }} />
        <div className='dets'>
          <p>Price: ${price}</p>
          <button onClick={() => {
            onAddToCart({ url, price }, id);
          }}>
            {isAdded ? 'Added' : 'Add to Cart'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default Product
