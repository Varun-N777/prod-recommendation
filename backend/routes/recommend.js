const express = require('express');
const router = express.Router();
const { getRecommendations } = require('../services/geminiService');

router.post('/', async (req, res) => {
  try {
    console.log("--- New Request Received ---");
    const { preference } = req.body;
    console.log("Preference:", preference);
    
    if (!preference || typeof preference !== 'string' || preference.trim() === '') {
      return res.status(400).json({ error: "Valid preference text is required" });
    }
    
    const recommendations = await getRecommendations(preference);
    
    res.json({ recommendations });
  } catch (error) {
    console.error("Recommendation route error:", error);
    res.status(500).json({ error: error.message || "An internal server error occurred while processing your request." });
  }
});

module.exports = router;
