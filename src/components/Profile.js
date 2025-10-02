import React, { useState } from 'react';
import './Profile.css';

const Profile = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '+91 9876543210',
    gender: 'Male',
    birthday: '1990-01-15'
  });

  const orders = [
    { id: 'ORD001', date: '2024-01-15', status: 'Delivered', total: 2499, items: 2 },
    { id: 'ORD002', date: '2024-01-10', status: 'Shipped', total: 1299, items: 1 },
    { id: 'ORD003', date: '2024-01-05', status: 'Processing', total: 3499, items: 3 }
  ];

  const addresses = [
    { id: 1, type: 'Home', name: 'John Doe', address: '123 Main St, City, State 12345', phone: '+91 9876543210', isDefault: true },
    { id: 2, type: 'Office', name: 'John Doe', address: '456 Business Ave, City, State 67890', phone: '+91 9876543210', isDefault: false }
  ];

  return (
    <div className="profile-page">
      <div className="profile-header">
        <button className="back-btn" onClick={onBack}>← Back to Home</button>
        <h1>My Account</h1>
      </div>

      <div className="profile-container">
        <div className="profile-sidebar">
          <div className="user-info">
            <div className="avatar">👤</div>
            <h3>{user.name}</h3>
            <p>{user.email}</p>
          </div>
          <nav className="profile-nav">
            <button className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
              Profile Information
            </button>
            <button className={activeTab === 'orders' ? 'active' : ''} onClick={() => setActiveTab('orders')}>
              My Orders
            </button>
            <button className={activeTab === 'addresses' ? 'active' : ''} onClick={() => setActiveTab('addresses')}>
              Saved Addresses
            </button>
            <button className={activeTab === 'wishlist' ? 'active' : ''} onClick={() => setActiveTab('wishlist')}>
              Wishlist
            </button>
            <button className={activeTab === 'coupons' ? 'active' : ''} onClick={() => setActiveTab('coupons')}>
              Coupons
            </button>
          </nav>
        </div>

        <div className="profile-content">
          {activeTab === 'profile' && (
            <div className="profile-info">
              <h2>Profile Information</h2>
              <form className="profile-form">
                <div className="form-group">
                  <label>Full Name</label>
                  <input type="text" value={user.name} onChange={(e) => setUser({...user, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={user.email} onChange={(e) => setUser({...user, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Phone</label>
                  <input type="tel" value={user.phone} onChange={(e) => setUser({...user, phone: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Gender</label>
                  <select value={user.gender} onChange={(e) => setUser({...user, gender: e.target.value})}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Birthday</label>
                  <input type="date" value={user.birthday} onChange={(e) => setUser({...user, birthday: e.target.value})} />
                </div>
                <button type="submit" className="save-btn">Save Changes</button>
              </form>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="orders-section">
              <h2>My Orders</h2>
              <div className="orders-list">
                {orders.map(order => (
                  <div key={order.id} className="order-card">
                    <div className="order-header">
                      <span className="order-id">#{order.id}</span>
                      <span className={`order-status ${order.status.toLowerCase()}`}>{order.status}</span>
                    </div>
                    <div className="order-details">
                      <p>Date: {order.date}</p>
                      <p>Items: {order.items}</p>
                      <p>Total: ₹{order.total}</p>
                    </div>
                    <button className="track-btn">Track Order</button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'addresses' && (
            <div className="addresses-section">
              <h2>Saved Addresses</h2>
              <button className="add-address-btn">+ Add New Address</button>
              <div className="addresses-list">
                {addresses.map(address => (
                  <div key={address.id} className="address-card">
                    <div className="address-header">
                      <span className="address-type">{address.type}</span>
                      {address.isDefault && <span className="default-badge">Default</span>}
                    </div>
                    <div className="address-details">
                      <h4>{address.name}</h4>
                      <p>{address.address}</p>
                      <p>{address.phone}</p>
                    </div>
                    <div className="address-actions">
                      <button className="edit-btn">Edit</button>
                      <button className="delete-btn">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'wishlist' && (
            <div className="wishlist-section">
              <h2>My Wishlist</h2>
              <p>Your wishlist is empty. Start adding items you love!</p>
            </div>
          )}

          {activeTab === 'coupons' && (
            <div className="coupons-section">
              <h2>My Coupons</h2>
              <div className="coupon-card">
                <div className="coupon-code">SAVE20</div>
                <div className="coupon-details">
                  <h4>20% Off on Orders Above ₹1999</h4>
                  <p>Valid till: 31st Dec 2024</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;