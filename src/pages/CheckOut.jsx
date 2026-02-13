import React from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Navbar'

const CheckOut = () => {
  return (
    <>
      <Header />

      <div className='container d-flex justify-content-center' style={{ paddingTop: "110px" }}>
        <div className="col-md-7 col-lg-8">
          <div className="card mb-4">
            <div className="card-header py-3">
              <h4 className="mb-0">Billing address</h4>
            </div>

            <div className="card-body">
              <form className="needs-validation" noValidate>
                <div className="row g-3">

                  <div className="col-sm-6 my-1">
                    <label className="form-label">First name</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-sm-6 my-1">
                    <label className="form-label">Last name</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-12 my-1">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="you@example.com"
                    />
                  </div>

                  <div className="col-12 my-1">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="1234 Main St"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label">
                      Address 2 <span className="text-muted">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Apartment or suite"
                    />
                  </div>

                  <div className="col-md-5 my-1">
                    <label className="form-label">Country</label>
                    <select className="form-select">
                      <option value="">Choose...</option>
                      <option>Cairo</option>
                      <option>Giza</option>
                      <option>Alexandria</option>
                    </select>
                  </div>

                  <div className="col-md-4 my-1">
                    <label className="form-label">State</label>
                    <select className="form-select">
                      <option value="">Choose...</option>
                      <option>EL-MARG</option>
                      <option>6-October</option>
                      <option>San Stefano</option>
                    </select>
                  </div>

                  <div className="col-md-3 my-1">
                    <label className="form-label">Zip</label>
                    <input type="text" className="form-control" />
                  </div>
                </div>

                <hr className="my-4" />

                <h4 className="mb-3">Payment</h4>

                <div className="row gy-3">
                  <div className="col-md-6">
                    <label className="form-label">Name on card</label>
                    <input type="text" className="form-control" />
                    <small className="text-muted">
                      Full name as displayed on card
                    </small>
                  </div>

                  <div className="col-md-6">
                    <label className="form-label">Credit card number</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">Expiration</label>
                    <input type="text" className="form-control" />
                  </div>

                  <div className="col-md-3">
                    <label className="form-label">CVV</label>
                    <input type="text" className="form-control" />
                  </div>
                </div>

                <hr className="my-4" />

                <button className="w-100 btn btn-primary" type="submit" disabled>
                  Continue to checkout
                </button>

                <Link to={"/cart"}>
                  <div className='d-flex justify-content-center pt-3'>
                    <button className="w-50 btn btn-primary" type="button">
              <i className="fa-solid fa-left-long pe-1"></i>   Back  To Cart
                    </button>
                  </div>
                </Link>

              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default CheckOut
