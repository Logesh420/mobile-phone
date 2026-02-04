import React, { useState, useEffect } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(storedCart);
    }, []);

    const removeFromCart = (index) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
        localStorage.setItem('cart', JSON.stringify(newCart));
    };

    const checkout = async () => {
        try {
            // Aggregate items
            const itemMap = new Map();
            cart.forEach(item => {
                if (itemMap.has(item.id)) {
                    itemMap.set(item.id, itemMap.get(item.id) + 1);
                } else {
                    itemMap.set(item.id, 1);
                }
            });

            const items = [];
            itemMap.forEach((qty, id) => {
                items.push({ productId: id, quantity: qty });
            });

            await api.post('/orders', items);
            alert("Order placed successfully!");
            setCart([]);
            localStorage.setItem('cart', '[]');
            navigate('/');
        } catch (err) {
            console.error(err);
            alert("Failed to place order. Ensure you are logged in.");
        }
    };

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Your Cart</h1>
            {cart.length === 0 ? <p>Cart is empty</p> : (
                <>
                    {cart.map((item, index) => (
                        <div key={index} style={{ borderBottom: '1px solid #ccc', padding: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                            <span>{item.name} - ${item.price}</span>
                            <button onClick={() => removeFromCart(index)}>Remove</button>
                        </div>
                    ))}
                    <button onClick={checkout} style={{ marginTop: '2rem', padding: '1rem', fontSize: '1.2rem' }}>Checkout</button>
                </>
            )}
        </div>
    );
};

export default Cart;
