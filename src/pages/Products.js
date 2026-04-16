import React from "react";
import products from "../products";
import ProductCard from "../components/ProductCard";

function Products() {
  return (
    <div className="container mt-4">
      <h2 className="text-center">Products</h2>

      <div className="d-flex flex-wrap justify-content-center">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Products;