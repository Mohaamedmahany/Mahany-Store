import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeCart } from "../Redux/CartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="container py-5 mt-5">

      {cartItems.length === 0 ? (
        <h4 className="text-center d-flex justify-content-center align-items-center" style={{ minHeight: "60vh" }}>
          Your cart is empty
          <i className="fa-regular fa-face-sad-cry ps-3 text-warning"></i>
        </h4>
      ) : (
        <div className="row g-4">
          
          {/* جزء المنتجااااات*/}
          <div className="col-12 col-lg-9">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="border rounded p-3 mb-3 shadow-sm"
              >
                <div className="row align-items-center g-3">

                  {/* جزءء الصورة */}
                  <div className="col-12 col-md-3 text-center">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="img-fluid"
                      style={{ maxHeight: "150px", objectFit: "contain" }}
                    />
                  </div>

                 
                  <div className="col-12 col-md-3">
                    <h6 className="mb-0 text-truncate">
                      {item.name}
                    </h6>
                  </div>

                  {/* جزء السعر */}
                  <div className="col-4 col-md-2 text-center">
                    <span className="fw-bold">${item.price}</span>
                  </div>

                  {/* جزء الحذف و الاضافه */}
                  <div className="col-4 col-md-2 d-flex justify-content-center align-items-center">
                    <button
                      className="btn btn-danger"
                      onClick={() => dispatch(removeCart(item.id))}
                    >
                      -
                    </button>

                    <span className="mx-3 fw-bold">{item.quantity}</span>

                    <button
                      className="btn btn-success"
                      onClick={() => dispatch(addToCart(item))}
                    >
                      +
                    </button>
                  </div>

                  {/*  جزء إجمالي المنتج */}
                  <div className="col-4 col-md-2 text-center">
                    <span className="fw-bold text-primary">
                      ${item.price * item.quantity}
                    </span>
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* 🟨 Order Summary */}
          <div className="col-12 col-lg-3">
            <div className="card shadow-lg border-0 p-4">
              <h5 className="fw-bold mb-3">Order Summary</h5>

              <hr />

              <div className="d-flex justify-content-between mb-2">
                <span>Items:</span>
                <span className="fw-bold">{cartItems.length}</span>
              </div>

              <div className="d-flex justify-content-between mb-3">
                <span>Total Price:</span>
                <span className="fw-bold text-primary">
                  ${totalPrice.toLocaleString()}
                </span>
              </div>

              <Link to="/checkout">
                <button className="btn btn-primary w-100">
                  Checkout
                </button>
              </Link>

              <Link to="/shop">
                <button className="btn btn-outline-primary w-100 mt-2">
                  Back to Products
                </button>
              </Link>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default Cart;
