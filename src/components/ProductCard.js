import React, { useState } from "react";

function ProductCard({ product }) {
  const [showDesc, setShowDesc] = useState(false);

  return (
    <div className="product-card">
      <img
        src={product.image}
        alt={product.name}
        onClick={() => setShowDesc(!showDesc)}
        style={{ cursor: "pointer" }}
      />

      <h3>{product.name}</h3>
      <p>{product.price} PKR</p>

      {/* POPUP DESCRIPTION */}
      {showDesc && (
        <div className="popup">
          <div className="popup-content">
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <button onClick={() => setShowDesc(false)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductCard;