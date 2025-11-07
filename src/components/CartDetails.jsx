import React from 'react'

const CartDetails = ({ cartItems, onRemoveItem }) => {
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1 }}>
      {cartItems.length === 0 ? (
        <p style={{ color: '#999', marginTop: '20px' }}>Your cart is empty</p>
      ) : (
        <>
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {cartItems.map((item, index) => (
              <div key={index} style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px',
                backgroundColor: '#f9f9f9',
                borderRadius: '4px',
                marginBottom: '8px',
                border: '1px solid #eee'
              }}>
                <div>
                  <p style={{ fontWeight: 'bold', marginBottom: '4px', fontSize: '14px' }}>{item.name}</p>
                  <p style={{ color: '#666', fontSize: '12px' }}>${item.price}</p>
                </div>
                <button onClick={() => onRemoveItem(index, item.productId)} style={{
                  padding: '6px 10px',
                  backgroundColor: '#ff4444',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}>
                  Remove
                </button>
              </div>
            ))}
          </div>
          <div style={{
            padding: '12px',
            backgroundColor: '#f0f0f0',
            borderRadius: '4px',
            borderTop: '2px solid #ddd',
            marginTop: '10px'
          }}>
            <p style={{ fontSize: '16px', fontWeight: 'bold', color: '#333' }}>
              Total: ${total.toFixed(2)}
            </p>
          </div>
        </>
      )}
    </div>
  )
}

export default CartDetails
