export const mockProducts = [
  // T-Shirts Collection
  { id: 1, name: 'Cotton T-Shirt', price: 999, originalPrice: 1999, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=400&fit=crop', brand: 'WOOSTRO', category: 'Men', type: 'Tshirts', color: 'Black' },
  { id: 2, name: 'Graphic Tee', price: 799, originalPrice: 1599, image: 'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=300&h=400&fit=crop', brand: 'Roadster', category: 'Men', type: 'Tshirts', color: 'White' },
  { id: 3, name: 'V-Neck T-Shirt', price: 699, originalPrice: 1399, image: 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=300&h=400&fit=crop', brand: 'HRX by Hrithik Roshan', category: 'Men', type: 'Tshirts', color: 'Blue' },
  { id: 4, name: 'Polo T-Shirt', price: 1299, originalPrice: 2199, image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300&h=400&fit=crop', brand: 'Tommy Hilfiger', category: 'Men', type: 'Tshirts', color: 'Navy Blue' },
  { id: 5, name: 'Striped T-Shirt', price: 899, originalPrice: 1799, image: 'https://images.unsplash.com/photo-1556821840-3a9c6dcb0e66?w=300&h=400&fit=crop', brand: 'Greylongg', category: 'Men', type: 'Tshirts', color: 'Grey' },
  { id: 6, name: 'Plain T-Shirt', price: 599, originalPrice: 1199, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=300&h=400&fit=crop', brand: 'Friskers', category: 'Men', type: 'Tshirts', color: 'Green' },
  { id: 7, name: 'Henley T-Shirt', price: 1099, originalPrice: 1999, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=300&h=400&fit=crop', brand: 'SZN', category: 'Men', type: 'Tshirts', color: 'Red' },
  { id: 8, name: 'Crew Neck Tee', price: 749, originalPrice: 1499, image: 'https://images.unsplash.com/photo-1506629905607-d405872c5c0d?w=300&h=400&fit=crop', brand: 'COLOR CAPITAL', category: 'Men', type: 'Tshirts', color: 'Black' },
  
  // Lounge T-Shirts
  { id: 9, name: 'Lounge Tee', price: 899, originalPrice: 1599, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=400&fit=crop', brand: 'WOOSTRO', category: 'Men', type: 'Lounge Tshirts', color: 'White' },
  { id: 10, name: 'Sleep T-Shirt', price: 699, originalPrice: 1299, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=400&fit=crop', brand: 'Roadster', category: 'Men', type: 'Lounge Tshirts', color: 'Grey' },
  
  // Women's Collection
  { id: 11, name: 'Summer Dress', price: 1299, originalPrice: 2599, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=400&fit=crop', brand: 'Tommy Hilfiger', category: 'Women', type: 'Dresses', color: 'Blue' },
  { id: 12, name: 'Floral Top', price: 899, originalPrice: 1599, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300&h=400&fit=crop', brand: 'WOOSTRO', category: 'Women', type: 'Tops', color: 'White' },
  { id: 13, name: 'High Waist Jeans', price: 1699, originalPrice: 2899, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=300&h=400&fit=crop', brand: 'Roadster', category: 'Women', type: 'Jeans', color: 'Blue' },
  { id: 14, name: 'Blazer Jacket', price: 2499, originalPrice: 4299, image: 'https://images.unsplash.com/photo-1544957992-20514f595d6f?w=300&h=400&fit=crop', brand: 'Greylongg', category: 'Women', type: 'Jackets', color: 'Black' },
  { id: 15, name: 'Maxi Dress', price: 1799, originalPrice: 2999, image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=300&h=400&fit=crop', brand: 'Friskers', category: 'Women', type: 'Dresses', color: 'Red' },
  { id: 16, name: 'Crop Top', price: 699, originalPrice: 1299, image: 'https://images.unsplash.com/photo-1564257577-4a5c5a2e8e8b?w=300&h=400&fit=crop', brand: 'SZN', category: 'Women', type: 'Tops', color: 'Green' },
  { id: 17, name: 'Midi Skirt', price: 1199, originalPrice: 1999, image: 'https://images.unsplash.com/photo-1583496661160-fb5886a13d27?w=300&h=400&fit=crop', brand: 'COLOR CAPITAL', category: 'Women', type: 'Skirts', color: 'Navy Blue' },
  { id: 18, name: 'Cardigan', price: 1599, originalPrice: 2699, image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=300&h=400&fit=crop', brand: 'HRX by Hrithik Roshan', category: 'Women', type: 'Sweaters', color: 'Grey' },
  
  // Kids Collection
  { id: 19, name: 'Kids T-Shirt', price: 599, originalPrice: 999, image: 'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?w=300&h=400&fit=crop', brand: 'WOOSTRO', category: 'Kids', type: 'Tshirts', color: 'Blue' },
  { id: 20, name: 'Kids Dress', price: 799, originalPrice: 1299, image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=300&h=400&fit=crop', brand: 'Roadster', category: 'Kids', type: 'Dresses', color: 'White' },
  { id: 21, name: 'Kids Jeans', price: 899, originalPrice: 1499, image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=300&h=400&fit=crop', brand: 'Greylongg', category: 'Kids', type: 'Jeans', color: 'Blue' },
  { id: 22, name: 'Kids Hoodie', price: 1099, originalPrice: 1799, image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=300&h=400&fit=crop', brand: 'Friskers', category: 'Kids', type: 'Hoodies', color: 'Red' },
  
  // Footwear
  { id: 23, name: 'Running Shoes', price: 2999, originalPrice: 4999, image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=400&fit=crop', brand: 'SZN', category: 'Footwear', type: 'Sports', color: 'Black' },
  { id: 24, name: 'Casual Sneakers', price: 2499, originalPrice: 3999, image: 'https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=300&h=400&fit=crop', brand: 'COLOR CAPITAL', category: 'Footwear', type: 'Casual', color: 'White' },
  { id: 25, name: 'Formal Shoes', price: 3499, originalPrice: 5999, image: 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=300&h=400&fit=crop', brand: 'Tommy Hilfiger', category: 'Footwear', type: 'Formal', color: 'Black' },
  { id: 26, name: 'Sandals', price: 1299, originalPrice: 1999, image: 'https://images.unsplash.com/photo-1603487742131-4160ec999306?w=300&h=400&fit=crop', brand: 'HRX by Hrithik Roshan', category: 'Footwear', type: 'Sandals', color: 'Grey' },
  
  // GenZ Collection
  { id: 27, name: 'Oversized Hoodie', price: 1999, originalPrice: 3299, image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=400&fit=crop', brand: 'WOOSTRO', category: 'GenZ', type: 'Hoodies', color: 'Black' },
  { id: 28, name: 'Ripped Jeans', price: 2199, originalPrice: 3699, image: 'https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=300&h=400&fit=crop', brand: 'Roadster', category: 'GenZ', type: 'Jeans', color: 'Blue' },
  { id: 29, name: 'GenZ Graphic Tee', price: 899, originalPrice: 1499, image: 'https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=300&h=400&fit=crop', brand: 'Greylongg', category: 'GenZ', type: 'Tshirts', color: 'White' },
  { id: 30, name: 'Bucket Hat', price: 699, originalPrice: 1199, image: 'https://images.unsplash.com/photo-1521369909029-2afed882baee?w=300&h=400&fit=crop', brand: 'Friskers', category: 'GenZ', type: 'Accessories', color: 'Green' }
];

export const brands = ['WOOSTRO', 'Greylongg', 'Roadster', 'HRX by Hrithik Roshan', 'Tommy Hilfiger', 'Friskers', 'SZN', 'COLOR CAPITAL'];
export const categories = ['Men', 'Women', 'Kids', 'Footwear', 'GenZ'];