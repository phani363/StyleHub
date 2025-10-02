import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate, useParams } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import ProductListing from './components/ProductListing';
import ProductPage from './components/ProductPage';
import Cart from './components/Cart';
import Wishlist from './components/Wishlist';
import Profile from './components/Profile';
import LoadingSpinner from './components/LoadingSpinner';
import { mockProducts } from './data/mockData';

function AppContent() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedOffer, setSelectedOffer] = useState('');
  const [showTrending, setShowTrending] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('');
    setSelectedBrand('');
    setSelectedOffer('');
    setShowTrending(false);
  };

  const handleSearch = (query) => {
    setIsLoading(true);
    setTimeout(() => {
      resetFilters();
      setSearchQuery(query);
      navigate('/products');
      setIsLoading(false);
    }, 2000);
  };

  const handleCategoryClick = (category) => {
    setIsLoading(true);
    setTimeout(() => {
      resetFilters();
      setSelectedCategory(category);
      navigate('/products');
      setIsLoading(false);
    }, 2000);
  };

  const handleBrandClick = (brand) => {
    resetFilters();
    setSelectedBrand(brand);
    navigate('/products');
  };

  const handleOfferClick = (offer) => {
    resetFilters();
    setSelectedOffer(offer);
    navigate('/products');
  };

  const handleTrendingClick = () => {
    resetFilters();
    setShowTrending(true);
    navigate('/products');
  };

  const handleProductClick = (product) => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleCartClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      navigate('/cart');
      setIsLoading(false);
    }, 2000);
  };

  const handleWishlistClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      navigate('/wishlist');
      setIsLoading(false);
    }, 2000);
  };

  const handleProfileClick = () => {
    setIsLoading(true);
    setTimeout(() => {
      navigate('/profile');
      setIsLoading(false);
    }, 2000);
  };

  const handleToggleWishlist = (product) => {
    setWishlistItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.filter(item => item.id !== product.id);
      }
      return [...prev, product];
    });
  };

  const handleRemoveFromWishlist = (id) => {
    setWishlistItems(prev => prev.filter(item => item.id !== id));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleBackToHome = () => {
    resetFilters();
    navigate('/');
  };

  const ProductPageWrapper = () => {
    const { id } = useParams();
    const product = mockProducts.find(p => p.id === parseInt(id));
    return (
      <ProductPage 
        product={product}
        onBack={() => navigate('/products')}
        onAddToCart={handleAddToCart}
        cartItems={cartItems}
        onCartClick={handleCartClick}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onToggleWishlist={handleToggleWishlist}
        wishlistItems={wishlistItems}
        onWishlistClick={handleWishlistClick}
        wishlistCount={wishlistItems.length}
      />
    );
  };

  return (
    <div className="App">
      {isLoading && <LoadingSpinner overlay={true} size="large" />}
      <Routes>
        <Route path="/" element={
          <Home 
            onSearch={handleSearch}
            onCategoryClick={handleCategoryClick}
            onBrandClick={handleBrandClick}
            onOfferClick={handleOfferClick}
            onTrendingClick={handleTrendingClick}
            onCartClick={handleCartClick}
            cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            onWishlistClick={handleWishlistClick}
            wishlistCount={wishlistItems.length}
            onProfileClick={handleProfileClick}
          />
        } />
        <Route path="/products" element={
          <ProductListing 
            searchQuery={searchQuery}
            selectedCategory={selectedCategory}
            selectedBrand={selectedBrand}
            selectedOffer={selectedOffer}
            showTrending={showTrending}
            onBack={handleBackToHome}
            onProductClick={handleProductClick}
            onAddToCart={handleAddToCart}
            cartItems={cartItems}
            onCartClick={handleCartClick}
            cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
            onToggleWishlist={handleToggleWishlist}
            wishlistItems={wishlistItems}
            onWishlistClick={handleWishlistClick}
            wishlistCount={wishlistItems.length}
          />
        } />
        <Route path="/product/:id" element={<ProductPageWrapper />} />
        <Route path="/cart" element={
          <Cart 
            cartItems={cartItems}
            onBack={handleBackToHome}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
          />
        } />
        <Route path="/wishlist" element={
          <Wishlist 
            wishlistItems={wishlistItems}
            onBack={handleBackToHome}
            onRemoveFromWishlist={handleRemoveFromWishlist}
            onAddToCart={handleAddToCart}
          />
        } />
        <Route path="/profile" element={
          <Profile 
            onBack={handleBackToHome}
          />
        } />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;