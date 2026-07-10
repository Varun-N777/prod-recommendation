import React, { useState } from 'react';
import { getRecommendations } from './services/api';
import products from './data/products';
import PreferenceInput from './components/PreferenceInput';
import RecommendationPanel from './components/RecommendationPanel';
import ProductGrid from './components/ProductGrid';

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [recommendedIds, setRecommendedIds] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleRecommendationSubmit = async (preference) => {
    setIsLoading(true);
    setError(null);
    setHasSearched(true);
    
    try {
      const ids = await getRecommendations(preference);
      setRecommendedIds(ids);
    } catch (err) {
      setError(err.message || 'An error occurred while fetching recommendations.');
      setRecommendedIds([]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container">
      <header className="header">
        <h1>AI Product Recommender</h1>
        <p>Describe what you're looking for, and our AI will find the perfect match.</p>
      </header>

      <main>
        <PreferenceInput 
          onSubmit={handleRecommendationSubmit} 
          isLoading={isLoading} 
          error={error} 
        />

        {hasSearched && recommendedIds.length > 0 && (
          <RecommendationPanel 
            products={products} 
            recommendedIds={recommendedIds} 
          />
        )}

        <div className="catalog-section">
          <h2>{hasSearched ? 'Full Catalog' : 'Our Products'}</h2>
          <ProductGrid 
            products={products} 
            recommendedIds={recommendedIds} 
          />
        </div>
      </main>
    </div>
  );
}

export default App;
