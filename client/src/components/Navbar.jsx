import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems } = useCart();

  return (
    <nav className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="nav-brand">ShopVerse</Link>
        <div className="nav-links">
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart ({totalItems})</Link>
          {user ? (
            <>
              {user.role === 'admin' && <Link to="/admin">Admin</Link>}
              <Link to="/orders">Orders</Link>
              <span className="nav-user">{user.name}</span>
              {user.role && <span className={`role-badge role-${user.role}`}>{user.role}</span>}
              <button onClick={logout} className="btn btn-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
