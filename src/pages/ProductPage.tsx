import { useParams } from "react-router-dom";
import { products } from "../products";
import { useCart } from "../hooks/useCart";
import { FaMinus, FaPlus } from "react-icons/fa";

export default function ProductPage() {
  const { itemInCart, getItemQty, addToCart, removeFromCart } = useCart();
  const { id } = useParams();

  if (!id) return <p>Not Found!</p>;

  const product = products.find((p) => p.id === Number(id));
  if (!product) return <p>Product not found!</p>;

  const qty = getItemQty(product.id);

  return (
    <div className="container my-4">
      <div className="row g-4 align-items-start">
        <div className="col-12 col-md-5 col-lg-4">
          <div className="card shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="card-img-top"
              style={{ height: 320, objectFit: "cover" }}
            />
          </div>
        </div>

        <div className="col-12 col-md-7 col-lg-8">
          <h2 className="mb-2">{product.name}</h2>
          <p className="text-muted">{product.description}</p>

          <div className="d-flex align-items-center gap-3 mb-3">
            <span className="fs-5">Price:</span>
            <span className="fs-4 fw-bold">${product.price}</span>
          </div>

          {itemInCart(product.id) ? (
            <div className="d-flex align-items-center gap-2">
              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => removeFromCart(+id)}
              >
                <FaMinus />
              </button>

              <span className="px-3 py-1 border rounded fw-semibold">
                {qty}
              </span>

              <button
                className="btn btn-outline-secondary btn-sm"
                onClick={() => addToCart(product.id)}
              >
                <FaPlus />
              </button>
            </div>
          ) : (
            <button
              className="btn btn-primary"
              onClick={() => addToCart(product.id)}
            >
              Add To Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
