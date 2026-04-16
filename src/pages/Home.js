import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* HERO SECTION */}
      <div className="bg-dark text-white text-center py-5">
        <h1>Welcome to Style Hub 🛍️</h1>
        <p>Your one-stop fashion destination</p>

        <Link to="/products" className="btn btn-warning mt-3">
          Shop Now
        </Link>
      </div>

      {/* ABOUT SECTION */}
      <div className="container mt-5">
        <h2 className="text-center">About Us</h2>
        <p className="text-center mt-3">
          Style Hub is a modern clothing store where you can find the latest
          fashion trends. We provide high-quality clothes at affordable prices.
          Our mission is to make fashion simple, stylish, and accessible for
          everyone.
        </p>
      </div>

      {/* FEATURES SECTION */}
      <div className="container mt-5">
        <h2 className="text-center mb-4">Why Choose Us?</h2>

        <div className="row text-center">

          <div className="col-md-4">
            <div className="card p-3">
              <h4>🔥 Trendy Fashion</h4>
              <p>Latest and stylish clothing collection.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3">
              <h4>💰 Affordable Prices</h4>
              <p>Best quality at reasonable prices.</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3">
              <h4>🚚 Fast Delivery</h4>
              <p>Quick and reliable delivery service.</p>
            </div>
          </div>

        </div>
      </div>

      {/* PRODUCTS PREVIEW */}
      <div className="container mt-5">
        <h2 className="text-center">Popular Products</h2>

        <div className="row mt-4 text-center">

          <div className="col-md-4">
            <div className="card p-3">
              <img src="https://via.placeholder.com/150" alt="" />
              <h5 className="mt-2">T-Shirt</h5>
              <p>2000 PKR</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3">
              <img src="https://via.placeholder.com/150" alt="" />
              <h5 className="mt-2">Jeans</h5>
              <p>4000 PKR</p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card p-3">
              <img src="https://via.placeholder.com/150" alt="" />
              <h5 className="mt-2">Jacket</h5>
              <p>7000 PKR</p>
            </div>
          </div>

        </div>
      </div>

      {/* FOOTER */}
      <div className="bg-dark text-white text-center py-3 mt-5">
        <p>© 2026 Style Hub. All Rights Reserved.</p>
      </div>

    </div>
  );
}

export default Home;