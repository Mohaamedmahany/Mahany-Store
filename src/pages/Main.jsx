import React from "react";

const Main = () => {
 const cardStyle = {
  height: "200px",
  width: "280px",
 background: "linear-gradient(135deg, #f8fbff, #eef5ff)",
  boxShadow: "0 20px 5px rgba(0,0,0,0.08)",
  border: "1px solid rgba(0,0,0,0.05)",
  transition: "0.3s ease",
};


  const iconCircle = {
    width: "55px",
    height: "55px",
    background: "linear-gradient(135deg,#0d6efd,#4dabf7)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white"
  };

  return (
    <>
      <style>
        {`
          .feature-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 20px 40px rgba(0,0,0,0.12);
          }
        `}
      </style>

      <div className="w-100 d-flex justify-content-center align-items-center mt-5 pb-5 flex-wrap gap-3">
        
        {/* Caaaaard 1 */}
        <div style={cardStyle} className="feature-card rounded-4">
          <div className="d-flex flex-column align-items-center justify-content-center h-100">
            <div style={iconCircle}>
              <i className="fa-solid fa-car fs-4"></i>
            </div>
            <div className="pt-3 pb-2 fs-5 fw-bold">Free Shipping</div>
            <div className="fs-6 text-secondary text-center">
             Fastest delivery service
            </div>
          </div>
        </div>

        {/* Caaaaard 2 */}
        <div style={cardStyle} className="feature-card rounded-4">
          <div className="d-flex flex-column align-items-center justify-content-center h-100">
            <div style={iconCircle}>
              <i className="fa-regular fa-credit-card fs-4"></i>
            </div>
            <div className="pt-3 pb-2 fs-5 fw-bold">Safe Payment</div>
            <div className="fs-6 text-secondary text-center">
          Our secure payment method
            </div>
          </div>
        </div>

        {/* Caaaaaaard 3 */}
        <div style={cardStyle} className="feature-card rounded-4">
          <div className="d-flex flex-column align-items-center justify-content-center h-100">
            <div style={iconCircle}>
              <i className="fa-solid fa-shield fs-4"></i>
            </div>
            <div className="pt-3 pb-2 fs-5 fw-bold">Secure Payment</div>
            <div className="fs-6 text-secondary text-center">
             Our secure payment method
            </div>
          </div>
        </div>

        {/* Caaaaaaaaaaard 4 */}
        <div style={cardStyle} className="feature-card rounded-4">
          <div className="d-flex flex-column align-items-center justify-content-center h-100">
            <div style={iconCircle}>
              <i className="fa-solid fa-headphones fs-4"></i>
            </div>
            <div className="pt-3 pb-2 fs-5 fw-bold">Back Guarantee</div>
            <div className="fs-6 text-secondary text-center">
             Warranty for products against defects   
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default Main;
