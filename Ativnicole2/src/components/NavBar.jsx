import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function NavBar() {
  const { totalItems } = useCart();

  return (
    <nav
      className="navbar navbar-expand-lg shadow-sm"
      style={{ backgroundColor: "#8e44ad" }}
    >
      <div className="container">
        <Link
          className="navbar-brand fw-bold fs-3 text-light"
          to="/"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          💋 GlamourStore
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link
                className="nav-link text-light fw-semibold"
                to="/"
                style={{
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#f8bbd0")}
                onMouseLeave={(e) => (e.target.style.color = "white")}
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className="nav-link text-light fw-semibold d-flex align-items-center"
                to="/cart"
                style={{
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#f8bbd0")}
                onMouseLeave={(e) => (e.target.style.color = "white")}
              >
                <i className="bi bi-bag-heart-fill me-2"></i>
                Carrinho ({totalItems()})
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
