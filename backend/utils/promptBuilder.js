const products = require('../data/products');

function buildRecommendationPrompt(preference) {
  const catalogStr = JSON.stringify(products, null, 2);
  
  return `You are a product recommendation engine. 
Your task is to recommend products from the provided catalog based on the user's preference.
You MUST recommend ONLY products that exist in the catalog.
You MUST return STRICT JSON and nothing else. No markdown formatting, no explanations, no extra text.
The JSON must follow this exact format:
{
  "recommendations": [1, 5, 8]
}

Product Catalog:
${catalogStr}

User Preference:
"${preference}"
`;
}

module.exports = { buildRecommendationPrompt };
