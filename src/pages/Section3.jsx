import React from "react";
import Data from "../data/products";
import { addToCart } from "../Redux/CartSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Section3 = () => {
  const dispatch = useDispatch()
  const alldata = [...Data];

  return (
    <div className="container py-5">
      <div className="info text-center mb-5">
        <h2 className="fw-bold">All Products</h2>
      </div>

      <div className="row">
        {alldata.map((item) => (
          <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
            <div className="card h-100 text-center shadow-sm">

                         <Link
                  to={`/product/${item.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
               >
                  <img
                    src={item.image}
                    className="card-img-top p-3 img-scale"
                    alt={item.name}
                    style={{ height: "200px", objectFit: "contain" }}
                  />
</Link>

              <div className="card-body d-flex flex-column align-items-center">
                <h5 className="card-title">{item.name}</h5>

                <h6 className="text-warning">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                </h6>

                <p className="text-black fw-bold fs-5 mb-3">
                  ${item.price.toLocaleString()}
                </p>

              
                       <button
  className="btn btn-primary mt-auto w-75 d"
  onClick={() => {
    dispatch(addToCart(item));
    toast.success("The product has been added");
  }}
>
  Add To Cart
</button>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Section3;
