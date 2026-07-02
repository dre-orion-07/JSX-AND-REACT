import React from 'react';
import product from './product';

function Name() {
  return (
    <div className="product-name">
      <span className="badge-label">Product</span>
      <h2>{product.name}</h2>
    </div>
  );
}

export default Name;
