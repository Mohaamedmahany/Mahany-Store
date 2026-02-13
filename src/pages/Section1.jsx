import React from "react";
import Data from "../data/products";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/CartSlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const Section1 = () => {
  const dispatch = useDispatch();

  const cheapestProducts = [...Data]
    .sort((a, b) => a.price - b.price)
    .slice(0, 6);

  return (
    <section className="py-5 ">
      <div className="container">
        <h2 className="fw-bold mb-5 text-center">Big Discount</h2>

        <div className="row">
          {cheapestProducts.map((item) => (
            <div key={item.id} className="col-md-4 mb-4">
              <div className="card h-100 text-center shadow-sm ">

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
                  <h6 className="card-title fw-semibold">{item.name}</h6>

                  <div className="text-warning mb-2">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>

                  <p className="text-black fw-bold fs-5 mb-3">
                    ${item.price.toLocaleString()}
                     <span class="text-primary text-decoration-line-through ms-2"> 1200 </span>
                  </p>

             
            <button
  className="btn btn-primary mt-auto w-75"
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
    </section>
  );
};

export default Section1;
