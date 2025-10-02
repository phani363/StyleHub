import React, { useState } from 'react';
import './Cart.css';

const Cart = ({ cartItems, onBack, onUpdateQuantity, onRemoveItem }) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  
  const coupons = {
    'SAVE10': { discount: 10, type: 'percentage', minAmount: 1000 },
    'FLAT200': { discount: 200, type: 'flat', minAmount: 1500 },
    'FIRST50': { discount: 50, type: 'percentage', minAmount: 500 }
  };
  
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const originalTotal = cartItems.reduce((sum, item) => sum + (item.originalPrice * item.quantity), 0);
  const productDiscount = originalTotal - subtotal;
  
  let couponDiscount = 0;
  if (appliedCoupon) {
    couponDiscount = appliedCoupon.type === 'percentage' 
      ? (subtotal * appliedCoupon.discount) / 100
      : appliedCoupon.discount;
  }
  
  const total = subtotal - couponDiscount;
  const totalSavings = productDiscount + couponDiscount;
  
  const applyCoupon = () => {
    const coupon = coupons[couponCode.toUpperCase()];
    if (coupon && subtotal >= coupon.minAmount) {
      setAppliedCoupon(coupon);
    }
  };
  
  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
  };

  return (
    <div className="cart">
      <div className="cart-header">
        <button onClick={onBack} className="back-btn">← Continue Shopping</button>
        <h2>Shopping Cart ({cartItems.length} items)</h2>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is empty</h3>
          <p>Add some products to get started</p>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} />
                <div className="item-details">
                  <h4>{item.name}</h4>
                  <p className="brand">{item.brand}</p>
                  <div className="price">
                    <span className="current">₹{item.price}</span>
                    <span className="original">₹{item.originalPrice}</span>
                  </div>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <div className="item-total">₹{item.price * item.quantity}</div>
                <button onClick={() => onRemoveItem(item.id)} className="remove-btn">×</button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <div className="coupon-section">
              <h3>Apply Coupon</h3>
              {!appliedCoupon ? (
                <div className="coupon-input">
                  <input 
                    type="text" 
                    placeholder="Enter coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                  />
                  <button onClick={applyCoupon}>APPLY</button>
                </div>
              ) : (
                <div className="applied-coupon">
                  <span>Coupon Applied: {couponCode.toUpperCase()}</span>
                  <button onClick={removeCoupon}>×</button>
                </div>
              )}
              <div className="available-coupons">
                <p>Available Coupons:</p>
                <div className="coupon-list">
                  <div className="coupon-item">SAVE10 - 10% off on ₹1000+</div>
                  <div className="coupon-item">FLAT200 - ₹200 off on ₹1500+</div>
                  <div className="coupon-item">FIRST50 - 50% off on ₹500+</div>
                </div>
              </div>
            </div>
            
            <div className="price-breakdown">
              <div className="summary-row">
                <span>Total MRP:</span>
                <span>₹{originalTotal}</span>
              </div>
              <div className="summary-row">
                <span>Product Discount:</span>
                <span className="savings">-₹{productDiscount}</span>
              </div>
              {appliedCoupon && (
                <div className="summary-row">
                  <span>Coupon Discount:</span>
                  <span className="savings">-₹{couponDiscount}</span>
                </div>
              )}
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="summary-row total">
                <span>Total Amount:</span>
                <span>₹{total}</span>
              </div>
              <div className="summary-row savings-total">
                <span>Total Savings:</span>
                <span className="savings">₹{totalSavings}</span>
              </div>
            </div>
            
            <button className="checkout-btn">PLACE ORDER</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;