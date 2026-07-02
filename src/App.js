import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card, Button, Badge } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';
import product from './product';
import './App.css';

// ── Provide your first name here (or leave empty string for the greeting fallback) ──
const firstName = "ORION";

function App() {
  return (
    <div className="app-wrapper">
      {/* Animated background blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />
      <div className="blob blob-3" />

      <div className="content-center">
        <h1 className="app-title">
          🎧 <span>TechStore</span>
        </h1>
        <p className="app-subtitle">Premium Audio — Redefined</p>

        {/* ── Product Card ── */}
        <Card className="product-card">
          <div className="card-top-bar">
            <Badge bg="warning" text="dark" className="top-badge">
              ⭐ Editor's Choice
            </Badge>
            <Badge bg="success" className="top-badge ms-2">In Stock</Badge>
          </div>

          {/* Product Image */}
          <Image />

          <Card.Body className="card-body-custom">
            {/* Product Name */}
            <Name />

            {/* Price */}
            <Price />

            {/* Description */}
            <Description />

            {/* Action Buttons */}
            <div className="card-actions">
              <Button variant="warning" className="btn-buy">
                🛒 Add to Cart
              </Button>
              <Button variant="outline-light" className="btn-wish">
                ♥ Wishlist
              </Button>
            </div>
          </Card.Body>
        </Card>

        {/* ── Greeting Section ── */}
        <div className="greeting-section">
          {firstName ? (
            <>
              <div className="greeting-card">
                <img
                  src={product.image}
                  alt="greeting visual"
                  className="greeting-img"
                />
                <div className="greeting-text">
                  <span className="wave">👋</span>
                  <h3>Hello, <span className="name-highlight">{firstName}</span>!</h3>
                  <p>Thanks for shopping with us. Enjoy your premium experience.</p>
                </div>
              </div>
            </>
          ) : (
            <div className="greeting-card greeting-card--anon">
              <span className="wave">👋</span>
              <h3>Hello, there!</h3>
              <p>Sign in to personalize your experience.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
