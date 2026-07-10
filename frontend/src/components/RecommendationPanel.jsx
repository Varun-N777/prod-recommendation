import React from 'react';
import ProductGrid from './ProductGrid';

const RecommendationPanel = ({ products, recommendedIds }) => {
  if (!recommendedIds || recommendedIds.length === 0) {
    return null;
  }

  const recommendedProducts = products.filter(p => recommendedIds.includes(p.id));

  if (recommendedProducts.length === 0) {
    return (
      <div className="recommendation-panel">
        <h2>Recommended For You</h2>
        <p>No products matched your request. Try adjusting your preference.</p>
      </div>
    );
  }

  return (
    <div className="recommendation-panel">
      <h2>Recommended For You</h2>
      <ProductGrid products={recommendedProducts} recommendedIds={recommendedIds} />
    </div>
  );
};

export default RecommendationPanel;
