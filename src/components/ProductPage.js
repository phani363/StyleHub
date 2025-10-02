import React from 'react';
import './ProductPage.css';

const ProductPage = ({ product, onBack, onAddToCart, cartItems, onCartClick, cartCount, onToggleWishlist, wishlistItems, onWishlistClick, wishlistCount }) => {
  if (!product) return null;

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
  const cartItem = cartItems.find(item => item.id === product.id);
  const isInCart = !!cartItem;
  const cartQuantity = cartItem ? cartItem.quantity : 0;
  const isInWishlist = wishlistItems.some(item => item.id === product.id);

  return (
    <div className="product-page">
      <div className="product-header">
        <button onClick={onBack} className="back-btn">← Back to Products</button>
        <div className="page-actions">
          <button onClick={onWishlistClick} className="wishlist-btn">
            <span className={`count-badge ${wishlistCount > 0 ? 'animate' : ''}`}>{wishlistCount}</span>
            ♥ Wishlist
          </button>
          <button onClick={onCartClick} className="cart-btn">
            <span className={`count-badge ${cartCount > 0 ? 'animate' : ''}`}>{cartCount}</span>
            🛒 Cart
          </button>
        </div>
      </div>
      
      <div className="product-container">
        <div className="product-image">
          <img src={product.image} alt={product.name} />
        </div>
        
        <div className="product-info">
          <h1>{product.name}</h1>
          <p className="brand">{product.brand}</p>
          
          <div className="price-section">
            <span className="current-price">₹{product.price}</span>
            <span className="original-price">₹{product.originalPrice}</span>
            <span className="discount">{discount}% OFF</span>
          </div>
          
          <div className="product-details">
            <h3>Product Details</h3>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Type:</strong> {product.type}</p>
            <p><strong>Brand:</strong> {product.brand}</p>
          </div>
          
          <div className="actions">
            <button className="add-to-bag" onClick={() => onAddToCart(product)}>
              {isInCart ? `ADDED ${cartQuantity} ITEM${cartQuantity > 1 ? 'S' : ''}` : 'ADD TO BAG'}
            </button>
            <button className="wishlist" onClick={() => onToggleWishlist(product)}>
              {isInWishlist ? '♥ WISHLISTED' : '♡ WISHLIST'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;