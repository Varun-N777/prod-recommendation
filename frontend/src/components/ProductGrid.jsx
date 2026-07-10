import React from 'react';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, recommendedIds }) => {
  return (
    <div className="product-grid">
      {products.map(product => (
        <ProductCard 
          key={product.id} 
          product={product} 
          isRecommended={recommendedIds && recommendedIds.includes(product.id)} 
        />
      ))}
    </div>
  );
};

export default ProductGrid;
