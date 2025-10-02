import React, { useState, useEffect } from 'react';
import './Home.css';
import LoadingSpinner from './LoadingSpinner';

const Home = ({ onCategoryClick, onBrandClick, onSearch, onOfferClick, onTrendingClick, onCartClick, cartCount, onWishlistClick, wishlistCount, onProfileClick }) => {
  const [currentAdIndex, setCurrentAdIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [pageLoading, setPageLoading] = useState(() => {
    return !sessionStorage.getItem('hasVisited');
  });
  const [navigationLoading, setNavigationLoading] = useState(false);
  const [showCartDropdown, setShowCartDropdown] = useState(false);
  const [searchSuggestions, setSearchSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [quickPreview, setQuickPreview] = useState(null);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showMenDropdown, setShowMenDropdown] = useState(false);
  const [showWomenDropdown, setShowWomenDropdown] = useState(false);
  const [showKidsDropdown, setShowKidsDropdown] = useState(false);
  const [dealsIndex, setDealsIndex] = useState(0);
  const [productsIndex, setProductsIndex] = useState(0);
  const [exploreIndex, setExploreIndex] = useState(0);

  const bannerAds = [
    {
      id: 1,
      title: 'MEGA SALE',
      subtitle: 'Up to 70% OFF on Fashion',
      buttonText: 'SHOP NOW',
      image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop'
    },
    {
      id: 2,
      title: 'NEW ARRIVALS',
      subtitle: 'Latest Trends Just Dropped',
      buttonText: 'EXPLORE',
      image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=400&fit=crop'
    },
    {
      id: 3,
      title: 'SUMMER COLLECTION',
      subtitle: 'Beat the Heat in Style',
      buttonText: 'DISCOVER',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200&h=400&fit=crop'
    },
    {
      id: 4,
      title: 'BRAND FESTIVAL',
      subtitle: 'Top Brands at Best Prices',
      buttonText: 'GRAB NOW',
      image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=1200&h=400&fit=crop'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentAdIndex(prev => (prev + 1) % bannerAds.length);
    }, 10000);
    return () => clearInterval(interval);
  }, [bannerAds.length]);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
    if (pageLoading) {
      setTimeout(() => {
        setPageLoading(false);
        sessionStorage.setItem('hasVisited', 'true');
      }, 5000);
    }
  }, [pageLoading]);

  useEffect(() => {
    const dealsInterval = setInterval(() => {
      setDealsIndex(prev => (prev + 1) % 2);
    }, 10000);
    return () => clearInterval(dealsInterval);
  }, []);

  useEffect(() => {
    const productsInterval = setInterval(() => {
      setProductsIndex(prev => (prev + 1) % 2);
    }, 10000);
    return () => clearInterval(productsInterval);
  }, []);

  useEffect(() => {
    const exploreInterval = setInterval(() => {
      setExploreIndex(prev => (prev + 1) % 2);
    }, 10000);
    return () => clearInterval(exploreInterval);
  }, []);

  const handleSearch = (value) => {
    if (value.length > 0) {
      const suggestions = ['T-shirts', 'Jeans', 'Sneakers', 'Dresses'].filter(item => 
        item.toLowerCase().includes(value.toLowerCase())
      );
      setSearchSuggestions(suggestions);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleNavigation = (callback) => {
    setNavigationLoading(true);
    setTimeout(() => {
      callback();
      setNavigationLoading(false);
    }, 2000);
  };

  const handleDealsNav = (direction) => {
    if (direction === 'next') {
      setDealsIndex(prev => (prev + 1) % 2);
    } else {
      setDealsIndex(prev => prev === 0 ? 1 : 0);
    }
  };

  const handleProductsNav = (direction) => {
    if (direction === 'next') {
      setProductsIndex(prev => (prev + 1) % 2);
    } else {
      setProductsIndex(prev => prev === 0 ? 1 : 0);
    }
  };

  const handleExploreNav = (direction) => {
    if (direction === 'next') {
      setExploreIndex(prev => (prev + 1) % 2);
    } else {
      setExploreIndex(prev => prev === 0 ? 1 : 0);
    }
  };
  const categories = [
    { id: 1, name: 'Men', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
    { id: 2, name: 'Women', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop' },
    { id: 3, name: 'Kids', image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=300&h=300&fit=crop' },
    { id: 4, name: 'Footwear', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop' },
    { id: 5, name: 'GenZ', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop' }
  ];

  const brands = [
    { id: 1, name: 'Nike', image: 'https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png' },
    { id: 2, name: 'Adidas', image: 'https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png' },
    { id: 3, name: 'Puma', image: 'https://logos-world.net/wp-content/uploads/2020/04/Puma-Logo.png' }
  ];

  const offers = [
    { id: 1, title: '50% OFF', subtitle: 'On All Summer Collection', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=200&fit=crop' },
    { id: 2, title: 'Buy 2 Get 1', subtitle: 'On Selected Items', image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=200&fit=crop' }
  ];

  const products = [
    { id: 1, name: 'Cotton T-Shirt', price: '₹999', originalPrice: '₹1999', image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=250&h=300&fit=crop', brand: 'Nike' },
    { id: 2, name: 'Denim Jeans', price: '₹1499', originalPrice: '₹2999', image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=250&h=300&fit=crop', brand: 'Zara' },
    { id: 3, name: 'Summer Dress', price: '₹1299', originalPrice: '₹2599', image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=250&h=300&fit=crop', brand: 'H&M' },
    { id: 4, name: 'Sneakers', price: '₹2999', originalPrice: '₹4999', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=250&h=300&fit=crop', brand: 'Adidas' }
  ];

  if (pageLoading) {
    return (
      <div className="page-loader">
        <div className="loader-content">
          <div className="myntra-logo">
            <span className="logo-text">StyleHub</span>
            <div className="logo-animation">
              <div className="fashion-icons">
                <span className="icon">👗</span>
                <span className="icon">👔</span>
                <span className="icon">👠</span>
                <span className="icon">👜</span>
              </div>
            </div>
          </div>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
          <p className="loading-text">Loading Fashion...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="home">
      <header className="header">
        <div className="header-top">
          <h1>StyleHub</h1>
          <div className="nav-links">
            <div 
              className="nav-item"
              onMouseEnter={() => setShowMenDropdown(true)}
              onMouseLeave={() => setTimeout(() => setShowMenDropdown(false), 50)}
            >
              <span onClick={() => handleNavigation(() => onCategoryClick('Men'))}>MEN</span>
              {showMenDropdown && (
                <div className="mega-menu" onMouseLeave={() => setTimeout(() => setShowMenDropdown(false), 50)}>
                  <div className="menu-column">
                    <h4>Topwear</h4>
                    <div className="menu-items">
                      <span>T-Shirts</span>
                      <span>Casual Shirts</span>
                      <span>Formal Shirts</span>
                      <span>Sweatshirts</span>
                      <span>Sweaters</span>
                      <span>Jackets</span>
                      <span>Blazers & Coats</span>
                      <span>Suits</span>
                      <span>Rain Jackets</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Indian & Festive Wear</h4>
                    <div className="menu-items">
                      <span>Kurtas & Kurta Sets</span>
                      <span>Sherwanis</span>
                      <span>Nehru Jackets</span>
                      <span>Dhotis</span>
                    </div>
                    <h4>Bottomwear</h4>
                    <div className="menu-items">
                      <span>Jeans</span>
                      <span>Casual Trousers</span>
                      <span>Formal Trousers</span>
                      <span>Shorts</span>
                      <span>Track Pants & Joggers</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Innerwear & Sleepwear</h4>
                    <div className="menu-items">
                      <span>Briefs & Trunks</span>
                      <span>Boxers</span>
                      <span>Vests</span>
                      <span>Sleepwear & Loungewear</span>
                      <span>Thermals</span>
                      <span>Plus Size</span>
                    </div>
                    <h4>Footwear</h4>
                    <div className="menu-items">
                      <span>Casual Shoes</span>
                      <span>Sports Shoes</span>
                      <span>Formal Shoes</span>
                      <span>Sneakers</span>
                      <span>Sandals & Floaters</span>
                      <span>Flip Flops</span>
                      <span>Socks</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Sports & Active Wear</h4>
                    <div className="menu-items">
                      <span>Sports Shoes</span>
                      <span>Sports Sandals</span>
                      <span>Active T-Shirts</span>
                      <span>Track Pants & Shorts</span>
                      <span>Tracksuits</span>
                      <span>Jackets & Sweatshirts</span>
                      <span>Sports Accessories</span>
                      <span>Swimwear</span>
                    </div>
                    <h4>Personal Care & Grooming</h4>
                    <div className="menu-items">
                      <span>Sunglasses & Frames</span>
                      <span>Watches</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Fashion Accessories</h4>
                    <div className="menu-items">
                      <span>Wallets</span>
                      <span>Belts</span>
                      <span>Perfumes & Body Mists</span>
                      <span>Trimmers</span>
                      <span>Deodorants</span>
                      <span>Ties, Cufflinks & Pocket Squares</span>
                      <span>Accessory Gift Sets</span>
                      <span>Caps & Hats</span>
                      <span>Mufflers, Scarves & Gloves</span>
                      <span>Phone Cases</span>
                      <span>Rings & Wristwear</span>
                      <span>Helmets</span>
                    </div>
                    <h4>Gadgets</h4>
                    <div className="menu-items">
                      <span>Smart Wearables</span>
                      <span>Fitness Gadgets</span>
                      <span>Headphones</span>
                      <span>Speakers</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div 
              className="nav-item"
              onMouseEnter={() => setShowWomenDropdown(true)}
              onMouseLeave={() => setTimeout(() => setShowWomenDropdown(false), 50)}
            >
              <span onClick={() => handleNavigation(() => onCategoryClick('Women'))}>WOMEN</span>
              {showWomenDropdown && (
                <div className="mega-menu" onMouseLeave={() => setTimeout(() => setShowWomenDropdown(false), 50)}>
                  <div className="menu-column">
                    <h4>Indian & Fusion Wear</h4>
                    <div className="menu-items">
                      <span>Kurtas & Suits</span>
                      <span>Kurtis, Tunics & Tops</span>
                      <span>Sarees</span>
                      <span>Ethnic Wear</span>
                      <span>Leggings, Salwars & Churidars</span>
                      <span>Skirts & Palazzos</span>
                      <span>Dress Materials</span>
                      <span>Lehenga Cholis</span>
                      <span>Dupattas & Shawls</span>
                      <span>Jackets</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Western Wear</h4>
                    <div className="menu-items">
                      <span>Dresses</span>
                      <span>Tops</span>
                      <span>Tshirts</span>
                      <span>Jeans</span>
                      <span>Trousers & Capris</span>
                      <span>Shorts & Skirts</span>
                      <span>Co-ords</span>
                      <span>Playsuits</span>
                      <span>Jumpsuits</span>
                      <span>Shrugs</span>
                      <span>Sweaters & Sweatshirts</span>
                      <span>Jackets & Coats</span>
                      <span>Blazers & Waistcoats</span>
                      <span>Plus Size</span>
                      <span>Maternity</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Footwear</h4>
                    <div className="menu-items">
                      <span>Flats</span>
                      <span>Casual Shoes</span>
                      <span>Heels</span>
                      <span>Boots</span>
                      <span>Sports Shoes & Floaters</span>
                    </div>
                    <h4>Sports & Active Wear</h4>
                    <div className="menu-items">
                      <span>Clothing</span>
                      <span>Footwear</span>
                      <span>Sports Accessories</span>
                      <span>Sports Equipment</span>
                    </div>
                    <h4>Lingerie & Sleepwear</h4>
                    <div className="menu-items">
                      <span>Bra</span>
                      <span>Briefs</span>
                      <span>Shapewear</span>
                      <span>Sleepwear & Loungewear</span>
                      <span>Swimwear</span>
                      <span>Camisoles & Thermals</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Beauty & Personal Care</h4>
                    <div className="menu-items">
                      <span>Makeup</span>
                      <span>Skincare</span>
                      <span>Premium Beauty</span>
                      <span>Lipsticks</span>
                      <span>Fragrances</span>
                    </div>
                    <h4>Gadgets</h4>
                    <div className="menu-items">
                      <span>Smart Wearables</span>
                      <span>Fitness Gadgets</span>
                      <span>Headphones</span>
                      <span>Speakers</span>
                    </div>
                    <h4>Jewellery</h4>
                    <div className="menu-items">
                      <span>Fashion Jewellery</span>
                      <span>Fine Jewellery</span>
                      <span>Earrings</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Accessories</h4>
                    <div className="menu-items">
                      <span>Belts, Scarves & More</span>
                      <span>Watches & Wearables</span>
                      <span>Sunglasses & Frames</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div 
              className="nav-item"
              onMouseEnter={() => setShowKidsDropdown(true)}
              onMouseLeave={() => setTimeout(() => setShowKidsDropdown(false), 50)}
            >
              <span onClick={() => handleNavigation(() => onCategoryClick('Kids'))}>KIDS</span>
              {showKidsDropdown && (
                <div className="mega-menu" onMouseLeave={() => setTimeout(() => setShowKidsDropdown(false), 200)}>
                  <div className="menu-column">
                    <h4>Boys Clothing</h4>
                    <div className="menu-items">
                      <span>T-Shirts</span>
                      <span>Shirts</span>
                      <span>Shorts</span>
                      <span>Jeans</span>
                      <span>Trousers</span>
                      <span>Clothing Sets</span>
                      <span>Ethnic Wear</span>
                      <span>Track Pants & Pyjamas</span>
                      <span>Jacket, Sweater & Sweatshirts</span>
                      <span>Party Wear</span>
                      <span>Innerwear & Thermals</span>
                      <span>Nightwear & Loungewear</span>
                      <span>Value Packs</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Girls Clothing</h4>
                    <div className="menu-items">
                      <span>Dresses</span>
                      <span>Tops</span>
                      <span>Tshirts</span>
                      <span>Clothing Sets</span>
                      <span>Lehenga choli</span>
                      <span>Kurta Sets</span>
                      <span>Party wear</span>
                      <span>Dungarees & Jumpsuits</span>
                      <span>Skirts & shorts</span>
                      <span>Tights & Leggings</span>
                      <span>Jeans, Trousers & Capris</span>
                      <span>Jacket, Sweater & Sweatshirts</span>
                      <span>Innerwear & Thermals</span>
                      <span>Nightwear & Loungewear</span>
                      <span>Value Packs</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Footwear</h4>
                    <div className="menu-items">
                      <span>Casual Shoes</span>
                      <span>Flipflops</span>
                      <span>Sports Shoes</span>
                      <span>Flats</span>
                      <span>Sandals</span>
                      <span>Heels</span>
                      <span>School Shoes</span>
                      <span>Socks</span>
                    </div>
                    <h4>Toys & Games</h4>
                    <div className="menu-items">
                      <span>Learning & Development</span>
                      <span>Activity Toys</span>
                      <span>Soft Toys</span>
                      <span>Action Figure / Play set</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Infants</h4>
                    <div className="menu-items">
                      <span>Bodysuits</span>
                      <span>Rompers & Sleepsuits</span>
                      <span>Clothing Sets</span>
                      <span>Tshirts & Tops</span>
                      <span>Dresses</span>
                      <span>Bottom wear</span>
                      <span>Winter Wear</span>
                      <span>Innerwear & Sleepwear</span>
                    </div>
                    <h4>Infant Care</h4>
                    <div className="menu-items">
                      <span>Home & Bath</span>
                      <span>Personal Care</span>
                    </div>
                  </div>
                  <div className="menu-column">
                    <h4>Kids Accessories</h4>
                    <div className="menu-items">
                      <span>Bags & Backpacks</span>
                      <span>Watches</span>
                      <span>Jewellery & Hair accessory</span>
                      <span>Sunglasses</span>
                      <span>Masks & Protective Gears</span>
                      <span>Caps & Hats</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="search-container">
            <div className="search-bar">
              <input 
                type="text" 
                placeholder="Search for products, brands and more" 
                onChange={(e) => handleSearch(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && onSearch(e.target.value)}
              />
              <button className="search-icon">
                🔍
              </button>
              {showSuggestions && (
                <div className="search-suggestions">
                  {searchSuggestions.map((suggestion, index) => (
                    <div key={index} className="suggestion-item" onClick={() => onSearch(suggestion)}>
                      {suggestion}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="header-actions">
            <button onClick={() => handleNavigation(() => onWishlistClick())} className="wishlist-btn">
              <span className={`count-badge ${wishlistCount > 0 ? 'animate' : ''}`}>{wishlistCount}</span>
              ♡
            </button>
            <div className="cart-container">
              <button 
                onClick={() => handleNavigation(() => onCartClick())} 
                className="cart-btn"
              >
                <span className={`count-badge ${cartCount > 0 ? 'animate' : ''}`}>{cartCount}</span>
                🛒
              </button>
              {showCartDropdown && (
                <div className="cart-dropdown">
                  <div className="cart-header">Shopping Bag ({cartCount})</div>
                  <div className="cart-items">
                    {cartCount > 0 ? (
                      <div className="cart-item">
                        <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=50&h=50&fit=crop" alt="Product" />
                        <div className="item-details">
                          <span>Cotton T-Shirt</span>
                          <span>₹999</span>
                        </div>
                      </div>
                    ) : (
                      <div className="empty-cart">Your bag is empty</div>
                    )}
                  </div>
                  <button className="view-bag-btn" onClick={() => handleNavigation(() => onCartClick())}>View Bag</button>
                </div>
              )}
            </div>
            <div className="profile-container">
              <div 
                className="profile-btn"
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
              >
                <span>👤</span>
                <span>Profile</span>
              </div>
              {showProfileDropdown && (
                <div className="profile-dropdown">
                  <div className="profile-header">
                    <div className="welcome-text">Welcome</div>
                    <div className="login-text">To access account and manage orders</div>
                    <button className="login-signup-btn">LOGIN / SIGNUP</button>
                  </div>
                  <div className="profile-menu">
                    <div className="menu-item" onClick={onProfileClick}>Profile</div>
                    <div className="menu-item" onClick={onProfileClick}>Orders</div>
                    <div className="menu-item" onClick={onWishlistClick}>Wishlist</div>
                    <div className="menu-item">Gift Cards</div>
                    <div className="menu-item">Contact Us</div>
                    <div className="menu-item">
                      StyleHub Insider<span className="new-badge">New</span>
                    </div>
                    <div className="menu-item">StyleHub Credit</div>
                    <div className="menu-item" onClick={onProfileClick}>Coupons</div>
                    <div className="menu-item">Saved Cards</div>
                    <div className="menu-item">Saved VPA</div>
                    <div className="menu-item" onClick={onProfileClick}>Saved Addresses</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      <section className="hero-banner">
        <div className="banner-slider">
          {bannerAds.map((ad, index) => (
            <div key={ad.id} className={`banner-slide ${currentAdIndex === index ? 'active' : ''}`}>
              <img src={ad.image} alt={ad.title} />
              <div className="banner-content">
                <h2>{ad.title}</h2>
                <p>{ad.subtitle}</p>
                <button className="shop-now-btn">{ad.buttonText}</button>
              </div>
            </div>
          ))}
          <button className="banner-nav prev" onClick={() => setCurrentAdIndex(prev => prev === 0 ? bannerAds.length - 1 : prev - 1)}>
            ‹
          </button>
          <button className="banner-nav next" onClick={() => setCurrentAdIndex(prev => (prev + 1) % bannerAds.length)}>
            ›
          </button>
          <div className="banner-dots">
            {bannerAds.map((_, index) => (
              <span 
                key={index} 
                className={`dot ${currentAdIndex === index ? 'active' : ''}`}
                onClick={() => setCurrentAdIndex(index)}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="newsletter-content">
          <h2>Get 10% Off Your First Order!</h2>
          <p>Subscribe to our newsletter for exclusive deals and latest fashion updates</p>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button className="subscribe-btn">Subscribe</button>
          </div>
        </div>
      </section>

      <section className="offers">
        <h2>Special Offers</h2>
        <div className="offer-slider">
          <div className="offer-track">
            {[...offers, ...offers, ...offers].map((offer, index) => (
              <div key={`${offer.id}-${index}`} className="offer-card" onClick={() => onOfferClick(offer.title)}>
                <img src={offer.image} alt={offer.title} />
                <div className="offer-content">
                  <h3>{offer.title}</h3>
                  <p>{offer.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="slider-nav prev">‹</button>
          <button className="slider-nav next">›</button>
        </div>
      </section>

      <section className="brands">
        <h2>Top Brands</h2>
        <div className="brand-slider">
          <div className="brand-track">
            {[...brands, ...brands, ...brands].map((brand, index) => (
              <div key={`${brand.id}-${index}`} className="brand-card" onClick={() => onBrandClick(brand.name)}>
                <img src={brand.image} alt={brand.name} />
              </div>
            ))}
          </div>
          <button className="slider-nav prev">‹</button>
          <button className="slider-nav next">›</button>
        </div>
      </section>

      <section className="deals">
        <h2>DEALS OF THE DAY</h2>
        <div className="deals-container">
          <button className="section-nav prev" onClick={() => handleDealsNav('prev')}>‹</button>
          <button className="section-nav next" onClick={() => handleDealsNav('next')}>›</button>
          <button className="section-nav prev" onClick={() => handleDealsNav('prev')}>‹</button>
          <button className="section-nav next" onClick={() => handleDealsNav('next')}>›</button>
          <div className={`deals-set ${dealsIndex === 0 ? 'active' : ''}`}>
            <div className="deal-card">
              <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=300&h=200&fit=crop" alt="Deal" />
              <div className="deal-info">
                <h4>Min 50% Off</h4>
                <p>Kurtas, Sets & more</p>
              </div>
            </div>
            <div className="deal-card">
              <img src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=200&fit=crop" alt="Deal" />
              <div className="deal-info">
                <h4>40-70% Off</h4>
                <p>Western Wear</p>
              </div>
            </div>
            <div className="deal-card">
              <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop" alt="Deal" />
              <div className="deal-info">
                <h4>Min 60% Off</h4>
                <p>Sports & Activewear</p>
              </div>
            </div>
          </div>
          <div className={`deals-set ${dealsIndex === 1 ? 'active' : ''}`}>
            <div className="deal-card">
              <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=200&fit=crop" alt="Deal" />
              <div className="deal-info">
                <h4>Up to 80% Off</h4>
                <p>Footwear Collection</p>
              </div>
            </div>
            <div className="deal-card">
              <img src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=200&fit=crop" alt="Deal" />
              <div className="deal-info">
                <h4>Flat 60% Off</h4>
                <p>Summer Dresses</p>
              </div>
            </div>
            <div className="deal-card">
              <img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=200&fit=crop" alt="Deal" />
              <div className="deal-info">
                <h4>Buy 2 Get 1</h4>
                <p>Casual T-Shirts</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="products">
        <h2>TRENDING IN FASHION</h2>
        <div className="products-container">
          <button className="section-nav prev" onClick={() => handleProductsNav('prev')}>‹</button>
          <button className="section-nav next" onClick={() => handleProductsNav('next')}>›</button>
          <button className="section-nav prev" onClick={() => handleProductsNav('prev')}>‹</button>
          <button className="section-nav next" onClick={() => handleProductsNav('next')}>›</button>
          <div className={`products-set ${productsIndex === 0 ? 'active' : ''}`}>
            {loading ? (
              Array(4).fill().map((_, index) => (
                <div key={index} className="skeleton-card">
                  <div className="skeleton-image"></div>
                  <div className="skeleton-content">
                    <div className="skeleton-line"></div>
                    <div className="skeleton-line short"></div>
                    <div className="skeleton-line"></div>
                  </div>
                </div>
              ))
            ) : (
              products.slice(0, 4).map((product) => (
                <div 
                  key={product.id} 
                  className="product-card" 
                  onClick={() => handleNavigation(() => onTrendingClick())}
                  onMouseEnter={() => setQuickPreview(product)}
                  onMouseLeave={() => setQuickPreview(null)}
                >
                  <div className="product-badges">
                    <span className="sale-badge">SALE</span>
                  </div>
                  <button className="wishlist-heart" onClick={(e) => { e.stopPropagation(); onWishlistClick(); }}>
                    ♡
                  </button>
                  <img src={product.image} alt={product.name} />
                  <div className="product-info">
                    <h4>{product.name}</h4>
                    <p className="brand">{product.brand}</p>
                    <div className="rating">
                      <span className="stars">★★★★☆</span>
                      <span className="rating-count">(4.2)</span>
                    </div>
                    <div className="price">
                      <span className="current-price">{product.price}</span>
                      <span className="original-price">{product.originalPrice}</span>
                    </div>
                  </div>
                  {quickPreview && quickPreview.id === product.id && (
                    <div className="quick-preview">
                      <button className="quick-view-btn">Quick View</button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
          <div className={`products-set ${productsIndex === 1 ? 'active' : ''}`}>
            {products.slice(0, 4).map((product) => (
              <div 
                key={`${product.id}-alt`} 
                className="product-card" 
                onClick={() => onTrendingClick()}
                onMouseEnter={() => setQuickPreview(product)}
                onMouseLeave={() => setQuickPreview(null)}
              >
                <div className="product-badges">
                  <span className="sale-badge">NEW</span>
                </div>
                <button className="wishlist-heart" onClick={(e) => { e.stopPropagation(); onWishlistClick(); }}>
                  ♡
                </button>
                <img src={product.image} alt={product.name} />
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p className="brand">{product.brand}</p>
                  <div className="rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-count">(4.8)</span>
                  </div>
                  <div className="price">
                    <span className="current-price">{product.price}</span>
                    <span className="original-price">{product.originalPrice}</span>
                  </div>
                </div>
                {quickPreview && quickPreview.id === product.id && (
                  <div className="quick-preview">
                    <button className="quick-view-btn">Quick View</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="categories-explore">
        <h2>EXPLORE TOP CATEGORIES</h2>
        <div className="explore-container">
          <button className="section-nav prev" onClick={() => handleExploreNav('prev')}>‹</button>
          <button className="section-nav next" onClick={() => handleExploreNav('next')}>›</button>
          <button className="section-nav prev" onClick={() => handleExploreNav('prev')}>‹</button>
          <button className="section-nav next" onClick={() => handleExploreNav('next')}>›</button>
          <div className={`explore-set ${exploreIndex === 0 ? 'active' : ''}`}>
            <div className="explore-card">
              <img src="https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=200&h=250&fit=crop" alt="Ethnic Wear" />
              <h4>Ethnic Wear</h4>
            </div>
            <div className="explore-card">
              <img src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=200&h=250&fit=crop" alt="Footwear" />
              <h4>Footwear</h4>
            </div>
            <div className="explore-card">
              <img src="https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=200&h=250&fit=crop" alt="Casual Wear" />
              <h4>Casual Wear</h4>
            </div>
            <div className="explore-card">
              <img src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=200&h=250&fit=crop" alt="Formal Wear" />
              <h4>Formal Wear</h4>
            </div>
          </div>
          <div className={`explore-set ${exploreIndex === 1 ? 'active' : ''}`}>
            <div className="explore-card">
              <img src="https://images.unsplash.com/photo-1506629905607-d405872c5c0d?w=200&h=250&fit=crop" alt="Sports Wear" />
              <h4>Sports Wear</h4>
            </div>
            <div className="explore-card">
              <img src="https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=200&h=250&fit=crop" alt="Party Wear" />
              <h4>Party Wear</h4>
            </div>
            <div className="explore-card">
              <img src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=200&h=250&fit=crop" alt="Traditional" />
              <h4>Traditional</h4>
            </div>
            <div className="explore-card">
              <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200&h=250&fit=crop" alt="Activewear" />
              <h4>Activewear</h4>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonials-grid">
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Amazing quality and fast delivery! Love my new dress."</p>
            <div className="customer">
              <img src="https://images.unsplash.com/photo-1494790108755-2616b612b786?w=50&h=50&fit=crop&crop=face" alt="Customer" />
              <span>Sarah M.</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Perfect fit and great customer service. Highly recommend!"</p>
            <div className="customer">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face" alt="Customer" />
              <span>John D.</span>
            </div>
          </div>
          <div className="testimonial-card">
            <div className="stars">⭐⭐⭐⭐⭐</div>
            <p>"Best online shopping experience. Will definitely shop again!"</p>
            <div className="customer">
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=50&h=50&fit=crop&crop=face" alt="Customer" />
              <span>Emma K.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="why-choose-us">
        <h2>Why Choose Us</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🚚</div>
            <h3>Free Shipping</h3>
            <p>Free delivery on orders above ₹999</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔄</div>
            <h3>Easy Returns</h3>
            <p>30-day hassle-free return policy</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">✅</div>
            <h3>Quality Guarantee</h3>
            <p>100% authentic products guaranteed</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📞</div>
            <h3>24/7 Support</h3>
            <p>Round-the-clock customer assistance</p>
          </div>
        </div>
      </section>

      <button className="back-to-top" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
        ↑
      </button>

      <div className="toast-container" id="toast-container"></div>
      {navigationLoading && <LoadingSpinner overlay={true} size="large" />}
    </div>
  );
};

export default Home;