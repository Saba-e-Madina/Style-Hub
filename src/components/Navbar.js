import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Style Hub</Link>

        <div>
          <Link className="btn btn-light me-2" to="/">Home</Link>
          <Link className="btn btn-light me-2" to="/products">Products</Link>
          <Link className="btn btn-light me-2" to="/cart">
            Cart ({cart.length})
          </Link>

          {user ? (
            <>
              <span className="text-white me-2">{user.email}</span>
              <button className="btn btn-danger" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-light me-2" to="/login">Login</Link>
              <Link className="btn btn-light" to="/signup">Signup</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;