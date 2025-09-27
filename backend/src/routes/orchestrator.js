const express = require('express');
const WhaleAnalyzer = require('../services/whale-analyzer');
const NewsAnalyst = require('../services/news-analyst');
const WhaleDiscovery = require('../services/whale-discovery');

const router = express.Router();
const whaleAnalyzer = new WhaleAnalyzer();
const newsAnalyst = new NewsAnalyst();
const whaleDiscovery = new WhaleDiscovery();

// Main chat endpoint - routes to appropriate agent
router.post('/chat', async (req, res) => {
  try {
    const { message, userRole = 'trader', context = {} } = req.body;

    if (!message) {
      return res.status(400).json({ 
        error: 'Message is required',
        example: 'Analyze wallet 0x742d35cc6670c0532925a3b8d11e8f7c8a8e8c4b'
      });
    }

    console.log(`🤖 Processing message: "${message}" for role: ${userRole}`);

    // Determine which agent to use based on message content
    const route = determineRoute(message);
    let response;

    switch (route.type) {
      case 'whale_analysis':
        response = await handleWhaleAnalysis(message, userRole, route.walletAddress);
        break;
      
      case 'whale_discovery':
        response = await handleWhaleDiscovery(message, userRole);
        break;
      
      case 'news_analysis':
        response = await handleNewsAnalysis(message, route.keywords);
        break;
      
      case 'combined':
        response = await handleCombinedAnalysis(message, userRole, route);
        break;
      
      default:
        response = await handleGeneralQuery(message, userRole);
    }

    res.json({
      success: true,
      data: {
        route: route.type,
        response,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error('❌ Orchestrator error:', error.message);
    res.status(500).json({ 
      error: error.message,
      success: false 
    });
  }
});

function determineRoute(message) {
  const lowerMessage = message.toLowerCase();
  
  // Check for wallet address patterns
  const walletRegex = /0x[a-fA-F0-9]{40}/g;
  const walletMatch = message.match(walletRegex);
  
  if (walletMatch) {
    return {
      type: 'whale_analysis',
      walletAddress: walletMatch[0],
      confidence: 0.9
    };
  }

  // Check for whale discovery requests
  const whaleKeywords = ['find whale', 'whale wallet', 'discover whale', 'active whale', 'top whale', 'whale alert'];
  const hasWhaleKeywords = whaleKeywords.some(keyword => lowerMessage.includes(keyword));
  
  if (hasWhaleKeywords) {
    return {
      type: 'whale_discovery',
      confidence: 0.9
    };
  }

  // Check for news-related keywords
  const newsKeywords = ['news', 'market', 'latest', 'update', 'trend', 'price', 'regulation'];
  const hasNewsKeywords = newsKeywords.some(keyword => lowerMessage.includes(keyword));
  
  if (hasNewsKeywords) {
    // Extract specific topics
    const cryptoTopics = ['bitcoin', 'btc', 'ethereum', 'eth', 'defi', 'nft', 'solana', 'ada'];
    const mentionedTopics = cryptoTopics.filter(topic => lowerMessage.includes(topic));
    
    return {
      type: 'news_analysis',
      keywords: mentionedTopics.length > 0 ? mentionedTopics : ['crypto'],
      confidence: 0.8
    };
  }

  // Check for combined requests
  if (lowerMessage.includes('analyze') && (lowerMessage.includes('news') || lowerMessage.includes('market'))) {
    return {
      type: 'combined',
      confidence: 0.7
    };
  }

  return {
    type: 'general',
    confidence: 0.5
  };
}

async function handleWhaleAnalysis(message, userRole, walletAddress) {
  try {
    const analysis = await whaleAnalyzer.analyzeWallet(walletAddress, userRole);
    
    return {
      type: 'whale_analysis',
      message: `I've analyzed the whale wallet ${walletAddress} for you as a ${userRole}.`,
      analysis: {
        walletAddress: analysis.walletAddress,
        patterns: analysis.patterns,
        summary: analysis.summary
      },
      suggestions: [
        'Find me more active whales',
        'Show me latest crypto news',
        'Analyze another wallet address'
      ]
    };
  } catch (error) {
    return {
      type: 'error',
      message: `Sorry, I couldn't analyze that wallet: ${error.message}`,
      suggestions: ['Try a different wallet address', 'Find whale wallets for me']
    };
  }
}

async function handleWhaleDiscovery(message, userRole) {
  try {
    const activeWhales = await whaleDiscovery.discoverActiveWhales();
    
    let responseMessage = `🐋 Found ${activeWhales.length} active whale wallets for ${userRole}s:\n\n`;
    
    activeWhales.forEach((whale, index) => {
      responseMessage += `**${index + 1}. ${whale.name}** (${whale.type})\n`;
      responseMessage += `Address: \`${whale.address}\`\n`;
      responseMessage += `Recent Activity: ${whale.recentTransactions || 0} transactions\n`;
      responseMessage += `Total Value: ${whale.totalValue || 'Unknown'} ETH\n`;
      responseMessage += `${whale.description}\n\n`;
    });
    
    return {
      type: 'whale_discovery',
      message: responseMessage,
      analysis: {
        whaleCount: activeWhales.length,
        whales: activeWhales.map(whale => ({
          address: whale.address,
          name: whale.name,
          type: whale.type,
          recentActivity: whale.recentTransactions,
          totalValue: whale.totalValue,
          activityScore: whale.activityScore
        }))
      },
      suggestions: activeWhales.slice(0, 3).map(whale => 
        `Analyze ${whale.name}: ${whale.address}`
      )
    };
  } catch (error) {
    return {
      type: 'error',
      message: `Sorry, I couldn't discover whale wallets: ${error.message}`,
      suggestions: ['Try analyzing a specific wallet', 'Get latest crypto news']
    };
  }
}

async function handleNewsAnalysis(message, keywords) {
  try {
    const analysis = await newsAnalyst.analyzeNews(keywords, 8);
    
    return {
      type: 'news_analysis',
      message: `Here's the latest market analysis for ${keywords.join(', ')}:`,
      analysis: {
        marketSentiment: analysis.investmentSummaries.marketSentiment,
        keyThemes: analysis.investmentSummaries.keyThemes,
        topNews: analysis.newsDigest.slice(0, 5).map(article => ({
          title: article.title,
          signal: article.investmentSignal,
          source: article.source,
          publishedAt: article.publishedAt
        })),
        actionableInsights: analysis.investmentSummaries.actionableInsights
      },
      suggestions: [
        'Analyze a specific wallet',
        'Get news for specific tokens',
        'Ask about regulatory updates'
      ]
    };
  } catch (error) {
    return {
      type: 'error',
      message: `Sorry, I couldn't fetch the latest news: ${error.message}`,
      suggestions: ['Try again in a moment', 'Ask about a specific topic']
    };
  }
}

async function handleCombinedAnalysis(message, userRole, route) {
  try {
    // Get both whale data and news
    const [newsAnalysis] = await Promise.all([
      newsAnalyst.analyzeNews(['crypto', 'bitcoin', 'ethereum'], 5)
    ]);

    return {
      type: 'combined_analysis',
      message: `Here's a comprehensive market overview for ${userRole}s:`,
      analysis: {
        marketOverview: {
          sentiment: newsAnalysis.investmentSummaries.marketSentiment,
          keyThemes: newsAnalysis.investmentSummaries.keyThemes,
          insights: newsAnalysis.investmentSummaries.actionableInsights
        },
        topNews: newsAnalysis.newsDigest.slice(0, 3)
      },
      suggestions: [
        'Paste a whale wallet to analyze',
        'Ask for specific token news',
        'Get regulatory updates'
      ]
    };
  } catch (error) {
    return {
      type: 'error',
      message: `Sorry, I couldn't complete the combined analysis: ${error.message}`,
      suggestions: ['Try a more specific request', 'Ask for just news or whale analysis']
    };
  }
}

async function handleGeneralQuery(message, userRole) {
  const examples = {
    trader: [
      'Paste a whale wallet address to analyze (e.g., 0x742d35cc6670c0532925a3b8d11e8f7c8a8e8c4b)',
      'Ask for "latest crypto news" or "Bitcoin news"',
      'Request "market sentiment analysis"'
    ],
    investor: [
      'Analyze whale accumulation patterns',
      'Get institutional adoption news',
      'Check regulatory development updates'
    ],
    analyst: [
      'Deep dive into whale behavior patterns',
      'Comprehensive market regime analysis',
      'Cross-reference news with on-chain data'
    ]
  };

  return {
    type: 'help',
    message: `Hi! I'm Aikiko, your crypto intelligence agent. I can analyze whale wallets and provide market news insights tailored for ${userRole}s.`,
    capabilities: [
      '🐋 **Whale Wallet Analysis** - Paste any Ethereum wallet address',
      '📰 **Market News Digest** - Get latest crypto news with investment signals',
      '🎯 **Role-based Insights** - Tailored analysis for traders, investors, and analysts'
    ],
    examples: examples[userRole] || examples.trader,
    suggestions: [
      'Analyze wallet: 0xd8da6bf26964af9d7eed9e03e53415d37aa96045',
      'Show me latest crypto news',
      'What\'s the market sentiment?'
    ]
  };
}

module.exports = router;
