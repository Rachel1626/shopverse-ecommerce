import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="hero">
      <h1>Welcome to ShopVerse</h1>
      <p>Discover amazing products at unbeatable prices.</p>
      <div className="hero-actions">
        <Link to="/products" className="btn btn-primary">Browse Products</Link>
        {!user && <Link to="/register" className="btn">Get Started</Link>}
      </div>
      <div className="features">
        <div className="feature-card">
          <span className="feature-icon">🛍️</span>
          <h3>Wide Selection</h3>
          <p>Hundreds of products across multiple categories</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🚚</span>
          <h3>Fast Shipping</h3>
          <p>Free delivery on orders over $50</p>
        </div>
        <div className="feature-card">
          <span className="feature-icon">🔒</span>
          <h3>Secure Checkout</h3>
          <p>Safe and encrypted payment processing</p>
        </div>
      </div>
    </div>
  );
}
