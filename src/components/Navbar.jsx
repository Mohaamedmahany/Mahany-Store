import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items);

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const closeNavbar = () => {
    const navbar = document.getElementById("navbarTogglerDemo02");
    if (navbar.classList.contains("show")) {
      navbar.classList.remove("show");
    }
  };

  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary fixed-top bg-danger">
      <div className="container pt-2 pb-2">
        <Link className="navbar-brand fw-bold logo-font" to="/" onClick={closeNavbar}>
          Mahany Store
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo02"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarTogglerDemo02">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            
            <li className="nav-item">
              <Link
                to="/"
                className="nav-link active fw-bold fs-5"
                onClick={closeNavbar}
              >
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/shop"
                className="nav-link fs-5 fw-medium ms-3 me-3"
                onClick={closeNavbar}
              >
                Shop
              </Link>
            </li>

            <li className="nav-item">
              <Link
                to="/Cart"
                className="nav-link fs-5 fw-medium ms-3 me-3"
                onClick={closeNavbar}
              >
                Cart
              </Link>
            </li>

            <li className="nav-item position-relative">
              <Link to="/cart" className="nav-link" onClick={closeNavbar}>
                <i className="fa-solid fa-cart-shopping text-dark fs-3"></i>

                {totalItems > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {totalItems}
                  </span>
                )}
              </Link>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
