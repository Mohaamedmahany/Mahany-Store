import React from "react";
import Data from "../data/products";
import { useDispatch } from "react-redux";
import { addToCart } from "../Redux/CartSlice";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";

const BestSection = () => {
  const dispatch = useDispatch();

  const Data1 = [...Data]
    .sort((a, b) => b.price - a.price)
    .slice(0, 6);

  return (
    <section className="py-5 ">
      <div className="container">
        {/*  جزء العنوااان */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Best Sales</h2>
        </div>

        <div className="row">
          {Data1.map((item3) => (
            <div key={item3.id} className="col-md-4 mb-4">
              <div className="card h-100  shadow-sm text-center">

                {/*  جزء الصوره  */}
  <Link
                  to={`/product/${item3.id}`}
                  style={{ textDecoration: "none", color: "inherit" }}
               >
                  <img
                    src={item3.image}
                    className="card-img-top p-3 img-scale"
                    alt={item3.name}
                    style={{ height: "200px", objectFit: "contain" }}
                  />
</Link>
                {/* حزء المعلومات */}
                <div className="card-body d-flex flex-column  align-items-center">
                  <h6 className="fw-semibold">{item3.name}</h6>

                  <div className="text-warning mb-2">
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                    <i className="fa-solid fa-star"></i>
                  </div>

                  <p className="text-black fw-bold fs-5 mb-3">
                    ${item3.price.toLocaleString()}
                  </p>

                  {/* زرار اضااافه الكااااارت*/}
                                     <button
                className="btn btn-primary mt-auto w-75 d"
                onClick={() => {
                  dispatch(addToCart(item3));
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

export default BestSection;
