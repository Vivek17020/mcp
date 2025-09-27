const express = require('express');
const WhaleAnalyzer = require('../services/whale-analyzer');

const router = express.Router();
const whaleAnalyzer = new WhaleAnalyzer();

// Analyze whale wallet
router.post('/analyze', async (req, res) => {
  try {
    const { walletAddress, userRole = 'trader' } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ 
        error: 'Wallet address is required',
        example: '0x742d35cc6670c0532925a3b8d11e8f7c8a8e8c4b'
      });
    }

    const analysis = await whaleAnalyzer.analyzeWallet(walletAddress, userRole);
    
    res.json({
      success: true,
      data: analysis
    });

  } catch (error) {
    console.error('❌ Whale analyzer error:', error.message);
    res.status(500).json({ 
      error: error.message,
      success: false 
    });
  }
});

// Get wallet summary (quick version)
router.get('/summary/:walletAddress', async (req, res) => {
  try {
    const { walletAddress } = req.params;
    const { role = 'trader' } = req.query;

    const analysis = await whaleAnalyzer.analyzeWallet(walletAddress, role);
    
    // Return only summary for quick responses
    res.json({
      success: true,
      data: {
        walletAddress,
        role,
        summary: analysis.summary,
        timestamp: analysis.timestamp
      }
    });

  } catch (error) {
    console.error('❌ Whale summary error:', error.message);
    res.status(500).json({ 
      error: error.message,
      success: false 
    });
  }
});

module.exports = router;
