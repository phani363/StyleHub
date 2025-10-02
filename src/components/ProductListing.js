import React, { useState, useEffect } from 'react';
import { mockProducts } from '../data/mockData';
import './ProductListing.css';

const ProductListing = ({ searchQuery, selectedCategory, selectedBrand, selectedOffer, showTrending, onBack, onProductClick, onAddToCart, cartItems, onCartClick, cartCount, onToggleWishlist, wishlistItems, onWishlistClick, wishlistCount }) => {
  const [filteredProducts, setFilteredProducts] = useState(mockProducts);
  const [sortBy, setSortBy] = useState('');
  const [filters, setFilters] = useState({
    categories: [],
    brands: [],
    colors: [],
    priceRange: [0, 10000],
    discountRange: null
  });

  useEffect(() => {
    let filtered = mockProducts;

    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    if (selectedBrand) {
      filtered = filtered.filter(product => product.brand === selectedBrand);
    }

    if (selectedOffer === '50% OFF') {
      filtered = filtered.filter(product => 
        ((product.originalPrice - product.price) / product.originalPrice) >= 0.5
      );
    } else if (selectedOffer === 'Buy 2 Get 1') {
      filtered = filtered.filter(product => product.category === 'Women' || product.category === 'Men');
    }

    if (showTrending) {
      filtered = filtered.slice(0, 8);
    }

    if (sortBy === 'price-low') {
      filtered = filtered.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      filtered = filtered.sort((a, b) => b.price - a.price);
    }

    // Apply additional filters
    if (filters.categories.length > 0) {
      filtered = filtered.filter(product => filters.categories.includes(product.type));
    }
    
    if (filters.brands.length > 0) {
      filtered = filtered.filter(product => filters.brands.includes(product.brand));
    }
    
    if (filters.colors.length > 0) {
      filtered = filtered.filter(product => filters.colors.includes(product.color));
    }
    
    filtered = filtered.filter(product => 
      product.price >= filters.priceRange[0] && product.price <= filters.priceRange[1]
    );
    
    if (filters.discountRange) {
      filtered = filtered.filter(product => {
        const discount = ((product.originalPrice - product.price) / product.originalPrice) * 100;
        return discount >= filters.discountRange;
      });
    }

    setFilteredProducts([...filtered]);
  }, [searchQuery, selectedCategory, selectedBrand, selectedOffer, showTrending, sortBy, filters]);

  const handleFilterChange = (filterType, value, checked) => {
    setFilters(prev => {
      const newFilters = { ...prev };
      
      if (filterType === 'categories' || filterType === 'brands' || filterType === 'colors') {
        if (checked) {
          newFilters[filterType] = [...prev[filterType], value];
        } else {
          newFilters[filterType] = prev[filterType].filter(item => item !== value);
        }
      } else if (filterType === 'priceRange') {
        newFilters.priceRange = value;
      } else if (filterType === 'discountRange') {
        newFilters.discountRange = value;
      }
      
      return newFilters;
    });
  };

  return (
    <div className="product-listing">
      <div className="listing-header">
        <button onClick={onBack} className="back-btn">← Back to Home</button>
        <h2>
          {searchQuery && `Search results for "${searchQuery}"`}
          {selectedCategory && !searchQuery && `${selectedCategory} Collection`}
          {selectedBrand && !searchQuery && !selectedCategory && `${selectedBrand} Products`}
          {selectedOffer && `${selectedOffer} - Special Offers`}
          {showTrending && 'Trending Products'}
          {!searchQuery && !selectedCategory && !selectedBrand && !selectedOffer && !showTrending && 'All Products'}
        </h2>
        <div className="header-right">
          <button onClick={onWishlistClick} className="wishlist-btn">
            <span className={`count-badge ${wishlistCount > 0 ? 'animate' : ''}`}>{wishlistCount}</span>
            ♥ Wishlist
          </button>
          <button onClick={onCartClick} className="cart-btn">
            <span className={`count-badge ${cartCount > 0 ? 'animate' : ''}`}>{cartCount}</span>
            🛒 Cart
          </button>
          <div className="sort-options">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="">Sort By</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="content-wrapper">
        <div className="filters-sidebar">
          <h3>FILTERS</h3>
          
          <div className="filter-section">
            <h4>Categories</h4>
            <div className="filter-options">
              <label>
                <input 
                  type="checkbox" 
                  onChange={(e) => handleFilterChange('categories', 'Tshirts', e.target.checked)}
                /> 
                Tshirts (250191)
              </label>
              <label>
                <input 
                  type="checkbox" 
                  onChange={(e) => handleFilterChange('categories', 'Lounge Tshirts', e.target.checked)}
                /> 
                Lounge Tshirts (1221)
              </label>
            </div>
          </div>

          <div className="filter-section">
            <h4>Brand</h4>
            <div className="filter-options">
              <label><input type="checkbox" onChange={(e) => handleFilterChange('brands', 'WOOSTRO', e.target.checked)} /> WOOSTRO (11634)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('brands', 'Greylongg', e.target.checked)} /> Greylongg (7093)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('brands', 'Roadster', e.target.checked)} /> Roadster (5321)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('brands', 'HRX by Hrithik Roshan', e.target.checked)} /> HRX by Hrithik Roshan (4214)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('brands', 'Tommy Hilfiger', e.target.checked)} /> Tommy Hilfiger (3988)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('brands', 'Friskers', e.target.checked)} /> Friskers (3471)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('brands', 'SZN', e.target.checked)} /> SZN (3349)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('brands', 'COLOR CAPITAL', e.target.checked)} /> COLOR CAPITAL (3324)</label>
              <span className="more-options">+ 1357 more</span>
            </div>
          </div>

          <div className="filter-section">
            <h4>Price</h4>
            <div className="price-range">
              <input 
                type="range" 
                min="0" 
                max="10000" 
                value={filters.priceRange[1]}
                onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
              />
              <span>₹0 - ₹{filters.priceRange[1]}+</span>
            </div>
          </div>

          <div className="filter-section">
            <h4>Color</h4>
            <div className="filter-options">
              <label><input type="checkbox" onChange={(e) => handleFilterChange('colors', 'Black', e.target.checked)} /> Black (42534)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('colors', 'White', e.target.checked)} /> White (31270)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('colors', 'Blue', e.target.checked)} /> Blue (26615)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('colors', 'Green', e.target.checked)} /> Green (17889)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('colors', 'Navy Blue', e.target.checked)} /> Navy Blue (17183)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('colors', 'Grey', e.target.checked)} /> Grey (16164)</label>
              <label><input type="checkbox" onChange={(e) => handleFilterChange('colors', 'Red', e.target.checked)} /> Red (11712)</label>
              <span className="more-options">+ 45 more</span>
            </div>
          </div>

          <div className="filter-section">
            <h4>Discount Range</h4>
            <div className="filter-options">
              <label><input type="radio" name="discount" onChange={() => handleFilterChange('discountRange', 10)} /> 10% and above</label>
              <label><input type="radio" name="discount" onChange={() => handleFilterChange('discountRange', 20)} /> 20% and above</label>
              <label><input type="radio" name="discount" onChange={() => handleFilterChange('discountRange', 30)} /> 30% and above</label>
              <label><input type="radio" name="discount" onChange={() => handleFilterChange('discountRange', 40)} /> 40% and above</label>
              <label><input type="radio" name="discount" onChange={() => handleFilterChange('discountRange', 50)} /> 50% and above</label>
              <label><input type="radio" name="discount" onChange={() => handleFilterChange('discountRange', 60)} /> 60% and above</label>
              <label><input type="radio" name="discount" onChange={() => handleFilterChange('discountRange', 70)} /> 70% and above</label>
              <label><input type="radio" name="discount" onChange={() => handleFilterChange('discountRange', 80)} /> 80% and above</label>
              <label><input type="radio" name="discount" onChange={() => handleFilterChange('discountRange', 90)} /> 90% and above</label>
            </div>
          </div>

          <div className="filter-section">
            <h4>Customer Rating</h4>
            <div className="filter-options">
              <label><input type="checkbox" /> 4★ & above (15234)</label>
              <label><input type="checkbox" /> 3★ & above (28456)</label>
            </div>
          </div>

          <div className="filter-section">
            <h4>Size</h4>
            <div className="size-options">
              <button className="size-btn">XS</button>
              <button className="size-btn">S</button>
              <button className="size-btn">M</button>
              <button className="size-btn">L</button>
              <button className="size-btn">XL</button>
              <button className="size-btn">XXL</button>
            </div>
          </div>
        </div>

        <div className="products-section">
          <div className="products-count">
            {filteredProducts.length} products found
          </div>

          <div className="products-grid">
        {filteredProducts.map(product => {
          const cartItem = cartItems.find(item => item.id === product.id);
          const isInCart = !!cartItem;
          const cartQuantity = cartItem ? cartItem.quantity : 0;
          const isInWishlist = wishlistItems.some(item => item.id === product.id);
          
          return (
            <div key={product.id} className="product-item">
              <button 
                className={`wishlist-heart ${isInWishlist ? 'active' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleWishlist(product);
                }}
              >
                {isInWishlist ? '♥' : '♡'}
              </button>
              <div className="product-content" onClick={() => onProductClick(product)}>
                <img src={product.image} alt={product.name} />
                <div className="product-details">
                  <h3>{product.name}</h3>
                  <p className="brand">{product.brand}</p>
                  <div className="price">
                    <span className="current">₹{product.price}</span>
                    <span className="original">₹{product.originalPrice}</span>
                    <span className="discount">
                      {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
                    </span>
                  </div>
                </div>
              </div>
              <button 
                className="add-to-cart-btn" 
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToCart(product);
                }}
              >
                {isInCart ? `${cartQuantity}` : '+'}
              </button>
            </div>
          );
        })}
          </div>

          {filteredProducts.length === 0 && (
            <div className="no-products">
              <h3>No products found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductListing;