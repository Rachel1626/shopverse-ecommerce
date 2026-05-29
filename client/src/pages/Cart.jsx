import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const API = 'http://localhost:5000/api';

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, totalAmount } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [address, setAddress] = useState({ street: '', city: '', zip: '' });
  const [placing, setPlacing] = useState(false);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setPlacing(true);
    try {
      const res = await fetch(`${API}/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: cart.map((i) => ({ productId: i._id, quantity: i.quantity })),
          shippingAddress: address,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message);
      }
      clearCart();
      navigate('/orders');
    } catch (err) {
      alert(err.message);
    } finally {
      setPlacing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="empty-state">
        <h2>Your cart is empty</h2>
        <button className="btn btn-primary" onClick={() => navigate('/products')}>Shop Now</button>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map((item) => (
            <div key={item._id} className="cart-item">
              <span className="cart-emoji">{item.image}</span>
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <p>${item.price.toFixed(2)}</p>
              </div>
              <div className="cart-qty">
                <button onClick={() => item.quantity > 1 && updateQty(item._id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQty(item._id, item.quantity + 1)}>+</button>
              </div>
              <span className="cart-subtotal">${(item.price * item.quantity).toFixed(2)}</span>
              <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item._id)}>Remove</button>
            </div>
          ))}
        </div>
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Total Items</span><span>{cart.length}</span></div>
          <div className="summary-row total"><span>Total</span><span>${totalAmount.toFixed(2)}</span></div>
          <form onSubmit={handleCheckout}>
            <h4>Shipping Address</h4>
            <input type="text" placeholder="Street" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} required />
            <input type="text" placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} required />
            <input type="text" placeholder="ZIP Code" value={address.zip} onChange={(e) => setAddress({ ...address, zip: e.target.value })} required />
            <button type="submit" className="btn btn-primary btn-full" disabled={placing}>
              {placing ? 'Placing Order...' : 'Place Order'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
