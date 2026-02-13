import React, { useState } from "react";
import { Link } from "react-router-dom";
import Data from "../data/products";
import { addToCart } from "../Redux/CartSlice";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const Shop = () => {
  const dispatch = useDispatch()

  const [filter, setFilter] = useState("all");
const [search, setSearch] = useState("");


  
const filteredProducts = Data.filter((item) => {
  const matchCategory =
    filter === "all" ||
    item.category.toLowerCase() === filter.toLowerCase();

  const matchSearch =
    item.name.toLowerCase().includes(search.toLowerCase());

  return matchCategory && matchSearch;
});

  return (
    <section className="py-5  mt-5">
      <div className="container">

      
        <div className="text-center mb-4 mt-3">
          <h2 className="fw-bold fs-1"> Shop  </h2>
        </div>
<div className="text-center mb-4">
  <input
    type="text"
    className="form-control w-50 mx-auto"
    placeholder="Search product..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
</div>
        {/* جزءءءء أزرار الفلتره*/}
        <div className="text-center mb-4">
          <button
            className={`btn me-2 mb-2 ${filter === "all" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter("all")}
          >
            All
          </button>

          <button
            className={`btn me-2 mb-2 ${filter === "sofa" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter("sofa")}
          >
            Sofa
          </button>

          <button
            className={`btn me-2 mb-2 ${filter === "mobile" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter("mobile")}
          >
            Mobile
          </button>

          <button
            className={`btn me-2 mb-2 ${filter === "wireless" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter("wireless")}
          >
            Wireless
          </button>

          <button
            className={`btn me-2 mb-2 ${filter === "watch" ? "btn-primary" : "btn-outline-primary"}`}
            onClick={() => setFilter("watch")}
          >
            Watch
          </button>
        </div>

        {/*  عرض المنتجات بعد الفلتره*/}
        <div className="row">
          {filteredProducts.map((item) => (
            <div key={item.id} className="col-md-4 col-lg-3 mb-4">

              <div className="card h-100  shadow-sm">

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

                  <div className="card-body text-center">
                    <h6 className="card-title fw-semibold">{item.name}</h6>

                    <h6 className="text-warning">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </h6>

                    <p className="fw-bold text-black fs-5">
                      ${item.price.toLocaleString()}
                    </p>
                  </div>
                </Link>

                {/*      Add to Caaart */}
                <div className="p-3 pt-0 d-flex justify-content-center">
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
    </section>
  );
};

export default Shop;
