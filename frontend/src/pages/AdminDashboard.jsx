import React, { useEffect, useState } from 'react';
import api from '../api';

const AdminDashboard = () => {
    const [products, setProducts] = useState([]);
    const [form, setForm] = useState({ name: '', brand: '', model: '', price: '', imageUrl: '', description: '' });
    const [editId, setEditId] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        const res = await api.get('/products');
        setProducts(res.data);
    };

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editId) {
                await api.put(`/products/${editId}`, form);
            } else {
                await api.post('/products', form);
            }
            setForm({ name: '', brand: '', model: '', price: '', imageUrl: '', description: '' });
            setEditId(null);
            fetchProducts();
        } catch (err) {
            alert("Error saving product");
        }
    };

    const handleEdit = (p) => {
        setForm(p);
        setEditId(p.id);
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure?")) {
            await api.delete(`/products/${id}`);
            fetchProducts();
        }
    };

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Admin Dashboard</h1>

            <div style={{ marginBottom: '2rem', border: '1px solid #ccc', padding: '1rem' }}>
                <h3>{editId ? 'Edit Product' : 'Add New Product'}</h3>
                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '1rem', maxWidth: '500px' }}>
                    <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
                    <input name="brand" placeholder="Brand" value={form.brand} onChange={handleChange} required />
                    <input name="model" placeholder="Model" value={form.model} onChange={handleChange} />
                    <input name="price" type="number" placeholder="Price" value={form.price} onChange={handleChange} required />
                    <input name="imageUrl" placeholder="Image URL" value={form.imageUrl} onChange={handleChange} />
                    <textarea name="description" placeholder="Description" value={form.description} onChange={handleChange}></textarea>
                    <button type="submit">{editId ? 'Update' : 'Add'}</button>
                    {editId && <button type="button" onClick={() => { setEditId(null); setForm({ name: '', brand: '', model: '', price: '', imageUrl: '', description: '' }); }}>Cancel</button>}
                </form>
            </div>

            <h3>Existing Products</h3>
            <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Brand</th>
                        <th>Price</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.brand}</td>
                            <td>${p.price}</td>
                            <td>
                                <button onClick={() => handleEdit(p)}>Edit</button>
                                <button onClick={() => handleDelete(p.id)} style={{ marginLeft: '10px', backgroundColor: 'red' }}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminDashboard;
