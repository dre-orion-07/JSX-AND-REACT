import React from 'react';
import product from './product';

function Image() {
  return (
    <div className="product-image-wrapper">
      <img
        src={product.image}
        alt={product.name}
        className="product-img"
      />
      <div className="img-glow" />
    </div>
  );
}

export default Image;
