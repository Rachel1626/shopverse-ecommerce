import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const API = 'http://localhost:5000/api';

export default function AdminDashboard() {
  const { token } = useAuth();
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [form, setForm] = useState({ name: '', description: '', price: '', category: '', stock: '', image: '' });
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    if (tab === 'products') {
      fetch(`${API}/products`).then((r) => r.json()).then(setProducts);
    } else {
      fetch(`${API}/orders`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json()).then(setOrders);
    }
  }, [tab, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const url = editing ? `${API}/products/${editing}` : `${API}/products`;
    const method = editing ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ ...form, price: Number(form.price), stock: Number(form.stock) }),
    });
    if (res.ok) {
      setForm({ name: '', description: '', price: '', category: '', stock: '', image: '' });
      setEditing(null);
      const updated = await fetch(`${API}/products`).then((r) => r.json());
      setProducts(updated);
    }
  };

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return;
    await fetch(`${API}/products/${id}`, { method: 'DELETE', headers: { Authorization: `Bearer ${token}` } });
    setProducts(products.filter((p) => p._id !== id));
  };

  const editProduct = (p) => {
    setForm({ name: p.name, description: p.description, price: String(p.price), category: p.category, stock: String(p.stock), image: p.image });
    setEditing(p._id);
  };

  const updateStatus = async (id, status) => {
    await fetch(`${API}/orders/${id}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    setOrders(orders.map((o) => (o._id === id ? { ...o, status } : o)));
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div className="admin-tabs">
        <button className={`btn ${tab === 'products' ? 'btn-primary' : ''}`} onClick={() => setTab('products')}>Products</button>
        <button className={`btn ${tab === 'orders' ? 'btn-primary' : ''}`} onClick={() => setTab('orders')}>Orders</button>
      </div>

      {tab === 'products' ? (
        <div className="admin-products">
          <div className="admin-form-card">
            <h3>{editing ? 'Edit Product' : 'Add Product'}</h3>
            <form onSubmit={handleSubmit} className="admin-form">
              <input type="text" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              <input type="text" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
              <input type="number" step="0.01" placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
              <input type="text" placeholder="Category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required />
              <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required />
              <input type="text" placeholder="Image emoji (optional)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
              <div className="admin-form-actions">
                <button type="submit" className="btn btn-primary">{editing ? 'Update' : 'Add'} Product</button>
                {editing && <button type="button" className="btn" onClick={() => { setEditing(null); setForm({ name: '', description: '', price: '', category: '', stock: '', image: '' }); }}>Cancel</button>}
              </div>
            </form>
          </div>
          <div className="admin-product-list">
            {products.map((p) => (
              <div key={p._id} className="admin-product-row">
                <span>{p.image} {p.name}</span>
                <span>${p.price.toFixed(2)}</span>
                <span>Stock: {p.stock}</span>
                <div>
                  <button className="btn btn-sm" onClick={() => editProduct(p)}>Edit</button>
                  <button className="btn btn-sm btn-danger" onClick={() => deleteProduct(p._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="admin-orders">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <span>Order #{order._id.slice(-8)}</span>
                <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="shipped">Shipped</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="order-items">
                {order.items.map((item, i) => (
                  <div key={i} className="order-item">
                    <span>{item.name} x{item.quantity}</span>
                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <div className="order-footer">
                <span>User: {order.user?.name || order.user}</span>
                <span className="order-total">Total: ${order.totalAmount.toFixed(2)}</span>
              </div>
            </div>
          ))}
          {orders.length === 0 && <p className="empty-state">No orders yet.</p>}
        </div>
      )}
    </div>
  );
}
