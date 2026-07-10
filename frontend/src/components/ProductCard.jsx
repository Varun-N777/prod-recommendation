import React from 'react';

const ProductCard = ({ product, isRecommended }) => {
  return (
    <div className={`product-card ${isRecommended ? 'recommended' : ''}`}>
      <div className="card-image-container">
        {isRecommended && <span className="recommend-badge">Recommended</span>}
        <img src={product.imageUrl} alt={product.name} className="product-image" />
      </div>
      <div className="card-content">
        <div className="card-header">
          <h3 className="product-name">{product.name}</h3>
          <span className="product-price">${product.price}</span>
        </div>
        <div className="product-brand">{product.brand}</div>
        <p className="product-description">{product.description}</p>
        <div className="product-meta">
          <span className="product-category">{product.category}</span>
          <div className="product-rating">
            <span className="star-icon">★</span>
            <span>{product.rating}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
