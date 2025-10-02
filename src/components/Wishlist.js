import React from 'react';
import './Wishlist.css';

const Wishlist = ({ wishlistItems, onBack, onRemoveFromWishlist, onAddToCart }) => {
  return (
    <div className="wishlist">
      <div className="wishlist-header">
        <button onClick={onBack} className="back-btn">← Back to Home</button>
        <h2>My Wishlist ({wishlistItems.length} items)</h2>
      </div>

      {wishlistItems.length === 0 ? (
        <div className="empty-wishlist">
          <h3>Your wishlist is empty</h3>
          <p>Add some products to your wishlist</p>
        </div>
      ) : (
        <div className="wishlist-grid">
          {wishlistItems.map(item => (
            <div key={item.id} className="wishlist-item">
              <button 
                className="remove-wishlist" 
                onClick={() => onRemoveFromWishlist(item.id)}
              >
                ×
              </button>
              <img src={item.image} alt={item.name} />
              <div className="item-info">
                <h4>{item.name}</h4>
                <p className="brand">{item.brand}</p>
                <div className="price">
                  <span className="current">₹{item.price}</span>
                  <span className="original">₹{item.originalPrice}</span>
                </div>
                <button 
                  className="move-to-bag" 
                  onClick={() => onAddToCart(item)}
                >
                  MOVE TO BAG
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;