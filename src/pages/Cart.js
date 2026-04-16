import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="container mt-4">
      <h2 className="text-center">Your Cart</h2>

      {cart.length === 0 ? (
        <p className="text-center">Your cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="card p-3 mb-2 d-flex justify-content-between">
              <div>
                <h5>{item.name}</h5>
                <p>${item.price}</p>
              </div>

              <button
                className="btn btn-danger"
                onClick={() => removeFromCart(index)}
              >
                Remove
              </button>
            </div>
          ))}

          <h4 className="text-end mt-3">Total: ${total}</h4>

          <div className="text-end">
            <button className="btn btn-warning mt-2" onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;