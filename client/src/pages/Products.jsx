import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

const API = 'http://localhost:5000/api';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const url = `${API}/products${category ? `?category=${category}` : ''}`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => { setProducts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [category]);

  const categories = [...new Set(products.map((p) => p.category))];

  if (loading) return <div className="loading">Loading products...</div>;

  return (
    <div>
      <div className="products-header">
        <h2>Products</h2>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {categories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      {products.length === 0 ? (
        <p className="empty-state">No products found.</p>
      ) : (
        <div className="product-grid">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}
