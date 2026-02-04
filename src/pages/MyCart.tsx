import { useCart } from "../hooks/useCart";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";

export default function MyCart() {
  const {
    cartItems,
    getCartLength,
    getCartTotal,
    addToCart,
    removeFromCart,
    deleteFromCart,
    clearCart,
    checkout
  } = useCart();

  const cartLength = getCartLength();

  if (cartLength === 0) {
    return (
      <div className="container my-4">
        <h3 className="mb-3">My Cart</h3>
        <div className="alert alert-info mb-0">Your cart is empty.</div>
      </div>
    );
  }

  return (
    <div className="container my-4">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <h3 className="mb-0">My Cart</h3>
        <span className="badge bg-dark">{cartLength} items</span>
      </div>

      <ul className="list-group mb-3">
        {cartItems?.map((item) => (
          <li
            key={item.id}
            className="list-group-item d-flex align-items-center justify-content-between"
          >
            <div className="d-flex align-items-center gap-3">
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: 70,
                  height: 70,
                  objectFit: "cover",
                  borderRadius: 10,
                }}
              />

              <div>
                <div className="fw-semibold">{item.name}</div>
                <small className="text-muted">${item.price}</small>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => removeFromCart(item.id)}
                >
                  <FaMinus />
                </button>

                <span className="px-3 py-1 border rounded fw-semibold">
                  {item.qty}
                </span>

                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => addToCart(item.id)}
                >
                  <FaPlus />
                </button>
              </div>

              <div
                className="fw-bold"
                style={{ minWidth: 90, textAlign: "right" }}
              >
                ${(item.price * item.qty).toFixed(2)}
              </div>

              <button
                className="btn btn-outline-danger btn-sm"
                onClick={() => deleteFromCart(item.id)}
                title="Remove item"
              >
                <FaTrash />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="card shadow-sm">
        <div className="card-body d-flex justify-content-between align-items-center">
          <h5 className="mb-0">Total</h5>
          <h4 className="mb-0">${getCartTotal()}</h4>
        </div>
      </div>

      <div className="d-flex gap-2 mt-4">
        <div className="btn btn-danger" onClick={() => clearCart()}>Clear Cart</div>
        <div className="btn btn-success" onClick={() => checkout()}>Checkout</div>
      </div>
    </div>
  );
}
