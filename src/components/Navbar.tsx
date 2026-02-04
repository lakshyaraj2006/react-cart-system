import { MdShoppingCart } from "react-icons/md";
import { useCart } from "../hooks/useCart";
import { Link } from "react-router-dom";
import ThemeToggleButton from "./ThemeToggleButton";

export default function Navbar() {
  const { getCartLength } = useCart();
  const length = getCartLength();

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          React Cart
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <a className="nav-link active" aria-current="page" href="/">
                Home
              </a>
            </li>
          </ul>
          <div className="navbar-nav d-flex gap-2">
            <Link
              to="/mycart"
              className="btn btn-secondary d-flex align-items-center gap-2"
            >
              <MdShoppingCart size={28} /> Cart ({length})
            </Link>
            <ThemeToggleButton />
          </div>
        </div>
      </div>
    </nav>
  );
}
