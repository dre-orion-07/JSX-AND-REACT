import React from 'react';
import product from './product';

function Description() {
  return (
    <div className="product-description">
      <h6 className="desc-label">About this product</h6>
      <p>{product.description}</p>
    </div>
  );
}

export default Description;
