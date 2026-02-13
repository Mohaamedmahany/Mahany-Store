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
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 text-center shadow-lg" style={{ width: "600px" , }}>
        <h2 className="mb-3 mb-5">{product.name}</h2>

        <img
          src={product.image}
          alt={product.name}
          className="img-fluid mb-3 img-scale"
          style={{ height: "290px", objectFit: "contain" }}
        />

        <p className="fw-bold mt-5 fs-3">Price : {product.price}$</p>
         <Link to={"/shop"} >
        <button className="w-50 btn btn-primary" type="button">
        <i class="fa-solid fa-arrow-left"></i>          Back To Product
        </button>
       </Link>
      </div>
    </div>
  );
};

export default ProductDetails;
