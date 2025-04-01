import { useState } from 'react';
import './App.css';
import ProductList from './components/ProductList';
import NavBar from './components/NavBar';
import Ads from './components/Ads';
import product1 from './assets/Bread.jpg';
import product2 from './assets/Coal.jpg';
import product3 from './assets/Diamond Pickaxe.png';
import product4 from './assets/Iron Pickaxe.png';
import product5 from './assets/Mushroom Tree.jpg';
import product6 from './assets/Mushroom.png';
import product7 from './assets/Oak Tree.jpg';
import product8 from './assets/Red Brick.jpg';
import product9 from './assets/Watermelon Slice.png';
import product10 from './assets/TNT.jpg';

function App() {
  const [products] = useState([
    { id: 1, name: "Bread", price: 10.99, image: product1 },
    { id: 2, name: "Coal", price: 19.99, image: product2 },
    { id: 3, name: "Diamond Pickaxe", price: 29.99, image: product3 },
    { id: 4, name: "Iron Pickaxe", price: 39.99, image: product4 },
    { id: 5, name: "Mushroom Tree", price: 49.99, image: product5 },
    { id: 6, name: "Mushroom", price: 59.99, image: product6 },
    { id: 7, name: "Oak Tree", price: 69.99, image: product7 },
    { id: 8, name: "Red Brick", price: 79.99, image: product8 },
    { id: 9, name: "Watermelon Slice", price: 89.99, image: product9 },
    { id: 10, name: "TNT", price: 99.99, image: product10 },
  ]);

  const ad = {
    id: 1,
    imageSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT96b_EwPBgQFC-lXcY39jyyUQFIrxzq7RBQg&s",
    altText: "Christians"
  };

  const [priceFilter, setPriceFilter] = useState('all');

  const filteredProducts = products.filter((product) => {
    if (priceFilter === 'all') return true;
    if (priceFilter === 'under50') return product.price < 50;
    if (priceFilter === '50to100') return product.price >= 50 && product.price <= 100;
    if (priceFilter === 'over100') return product.price > 100;
    return true;
  });

  return (
    <>
      <NavBar />
      <div className="app-container">
        <h1>E-Commerce Store</h1>
        <p>Welcome to our E-Commerce Store! Count the dot!</p>
        <div className="filter-container">
          <label htmlFor="priceFilter">Filter by Price: </label>
          <select
            id="priceFilter"
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
          >
            <option value="all">All Products</option>
            <option value="under50">Under $50</option>
            <option value="50to100">$50 - $100</option>
            <option value="over100">Over $100</option>
          </select>
        </div>
        <ProductList products={filteredProducts} />
      </div>
      <div className="ad-sidebar">
        <Ads imageSrc={ad.imageSrc} altText={ad.altText} />
      </div>
    </>
  );
}

export default App;