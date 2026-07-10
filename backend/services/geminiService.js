const { GoogleGenAI } = require('@google/genai');
const { buildRecommendationPrompt } = require('../utils/promptBuilder');

async function getRecommendations(preference) {
  try {
    // Initialize inside function to ensure env vars are loaded
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const prompt = buildRecommendationPrompt(preference);
    
    console.log("Calling Gemini API...");
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      }
    });
    console.log("Received response from Gemini API");
    
    let textResponse = response.text;
    textResponse = textResponse.replace(/```json/gi, '').replace(/```/g, '').trim();
    
    // Parse the JSON response
    try {
      const parsed = JSON.parse(textResponse);
      // Validate that recommendations is an array of numbers
      if (Array.isArray(parsed.recommendations)) {
          return parsed.recommendations;
      }
      return [];
    } catch (parseError) {
      console.error("Error parsing Gemini response:", parseError);
      return [];
    }
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    let errorMessage = "Failed to get recommendations from AI";
    if (error.status === 429) {
      errorMessage = "Gemini API Rate Limit or Quota Exceeded. Please check your API key billing status or try again later.";
    } else if (error.status === 503) {
      errorMessage = "Gemini API is currently experiencing high demand. Please try again later.";
    } else if (error.status === 400) {
      errorMessage = "Invalid Gemini API Key. Please verify your .env file.";
    }
    throw new Error(errorMessage);
  }
}

module.exports = { getRecommendations };
