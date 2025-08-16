import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import './ProductList.css';

const products = [
  {
    id: 1,
    name: "Phone",
    price: 30000,
    image: "https://images.pexels.com/photos/699122/pexels-photo-699122.jpeg"
  },
  {
    id: 2,
    name: "Laptop",
    price: 90000,
    image: "https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg"
  },
  {
    id: 3,
    name: "Headphones",
    price: 1500,
    image: "https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg"

  },
  {
    id: 4,
    name: "Smart Watch",
    price: 1999,
    image: "https://images.pexels.com/photos/3783416/pexels-photo-3783416.jpeg"
  },
  {
    id: 5,
    name: "Gaming Mouse",
    price: 1299,
    image: "https://images.pexels.com/photos/2115256/pexels-photo-2115256.jpeg"
  },
  {
    id: 6,
    name: "Bluetooth Speaker",
    price: 3499,
    image: "https://images.pexels.com/photos/1034653/pexels-photo-1034653.jpeg"
  },
  {
    id: 7,
    name: "DSLR Camera",
    price: 45000,
    image: "https://images.pexels.com/photos/1787234/pexels-photo-1787234.jpeg"
  },
  {
    id: 8,
    name: "Tablet",
    price: 18000,
    image: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg"
  },
  {
    id: 9,
    name: "Wireless Charger",
    price: 2500,
    image: "https://images.pexels.com/photos/5083491/pexels-photo-5083491.jpeg"
  }
];

const ProductList = () => {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="product-container">
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            <img src={p.image} alt={p.name} />
            <h3>{p.name}</h3>
            <p>Price: ₹{p.price}</p>
            <button onClick={() => addToCart(p)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
