import React, { useEffect, useState, useContext } from 'react';
import api from '../api';
import { AuthContext } from '../context/AuthContext';
import './Home.css';

const Home = () => {
    const [products, setProducts] = useState([]);
    const { user } = useContext(AuthContext);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await api.get('/products');
            setProducts(res.data);
        } catch (err) {
            console.error("Error fetching products", err);
        }
    };

    const addToCart = async (product) => {
        if (!user) {
            alert("Please login to add to cart");
            return;
        }
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        cart.push(product);
        localStorage.setItem('cart', JSON.stringify(cart));
        alert(`Added ${product.name} to cart!`);
    };

    return (
        <div className="home-container">
            <h1>Latest Mobile Phones</h1>
            <div className="product-grid">
                {products.map(p => (
                    <div key={p.id} className="product-card">
                        <img src={p.imageUrl || "https://placehold.co/200x300?text=Mobile"} alt={p.name} />
                        <h3>{p.name}</h3>
                        <p>{p.brand} - {p.model}</p>
                        <p className="price">${p.price}</p>
                        <button onClick={() => addToCart(p)}>Add to Cart</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;
