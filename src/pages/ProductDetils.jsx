import { Link, useParams } from "react-router-dom";
import Data from "../data/products";

const ProductDetails = () => {
  const { id } = useParams();

  const product = Data.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2 className="text-center mt-5"> Product Not Found </h2>;
  }

  return (
    <div className="container d-flex justify-content-center align-items-center min-vh-100">
      <div
        className="card p-3 p-md-4 text-center shadow-lg"
        style={{ width: "90%", maxWidth: "600px" }}
      >
        <h2 className="mb-3 mb-md-5 fs-4 fs-md-2">{product.name}</h2>
          <img
          src={product.image}
          alt={product.name}
          className="img-fluid mb-3 img-scale"
          style={{
            height: window.innerWidth < 768 ? "200px" : "290px",
            objectFit: "contain"
          }}
        />

        <p className="fw-bold mt-4 mt-md-5 fs-5 fs-md-3">
          Price : {product.price}$
        </p>

        <Link to={"/shop"}>
          <button className="w-75 w-md-50 btn btn-primary mt-3" type="button">
            <i className="fa-solid fa-arrow-left"></i> Back To Product
          </button>
        </Link>
      </div>
    </div>
  );
};

export default ProductDetails;
