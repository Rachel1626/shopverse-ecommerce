import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="card product-card">
      <div className="product-emoji">{product.image}</div>
      <div className="card-body">
        <h3>{product.name}</h3>
        <p className="product-desc">{product.description}</p>
        <span className="product-category">{product.category}</span>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span className="product-stock">{product.stock} left</span>
        </div>
        <button
          className="btn btn-primary btn-full"
          onClick={() => addToCart(product)}
          disabled={product.stock === 0}
        >
          {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
}
