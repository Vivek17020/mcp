const express = require('express');
const NewsAnalyst = require('../services/news-analyst');

const router = express.Router();
const newsAnalyst = new NewsAnalyst();

// Get market news digest
router.get('/digest', async (req, res) => {
  try {
    const { keywords, limit = 10 } = req.query;
    
    const keywordList = keywords ? keywords.split(',').map(k => k.trim()) : undefined;
    const analysis = await newsAnalyst.analyzeNews(keywordList, parseInt(limit));
    
    res.json({
      success: true,
      data: analysis
    });

  } catch (error) {
    console.error('❌ News digest error:', error.message);
    res.status(500).json({ 
      error: error.message,
      success: false 
    });
  }
});

// Search specific topic
router.post('/search', async (req, res) => {
  try {
    const { topic } = req.body;

    if (!topic) {
      return res.status(400).json({ 
        error: 'Topic is required',
        example: 'Bitcoin regulation'
      });
    }

    const results = await newsAnalyst.searchSpecificTopic(topic);
    
    res.json({
      success: true,
      data: results
    });

  } catch (error) {
    console.error('❌ News search error:', error.message);
    res.status(500).json({ 
      error: error.message,
      success: false 
    });
  }
});

// Get investment summaries only
router.get('/summaries', async (req, res) => {
  try {
    const analysis = await newsAnalyst.analyzeNews();
    
    res.json({
      success: true,
      data: {
        marketSentiment: analysis.investmentSummaries.marketSentiment,
        keyThemes: analysis.investmentSummaries.keyThemes,
        actionableInsights: analysis.investmentSummaries.actionableInsights,
        timestamp: analysis.timestamp
      }
    });

  } catch (error) {
    console.error('❌ News summaries error:', error.message);
    res.status(500).json({ 
      error: error.message,
      success: false 
    });
  }
});

module.exports = router;
