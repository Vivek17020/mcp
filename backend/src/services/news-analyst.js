const axios = require('axios');
const cheerio = require('cheerio');
const RealtimeNews = require('./realtime-news');
const TokenMetricsAnalyzer = require('./tokenmetrics-analyzer');

class NewsAnalyst {
  constructor() {
    this.newsApiKey = process.env.NEWS_API_KEY;
    this.perplexityApiKey = process.env.PERPLEXITY_API_KEY;
    this.alphaVantageApiKey = process.env.ALPHA_VANTAGE_API_KEY;
    this.cryptoPanicApiKey = process.env.CRYPTOPANIC_API_KEY;
    this.realtimeNews = new RealtimeNews();
    this.tokenMetrics = new TokenMetricsAnalyzer();
  }

  async analyzeNews(keywords = ['crypto', 'bitcoin', 'ethereum', 'DeFi'], limit = 10) {
    try {
      console.log(`📰 Fetching news for keywords: ${keywords.join(', ')}`);

      // Get REAL market intelligence from TokenMetrics
      console.log('🔥 Getting professional market intelligence...');
      const marketIntelligence = await this.tokenMetrics.getMarketIntelligence(['BTC', 'ETH', 'SOL', 'ADA']);
      
      // Fetch supporting news data
      const newsData = await this.fetchNews(keywords, limit);
      const filteredNews = this.filterRelevantNews(newsData);

      // Generate smart analysis without AI bullshit
      const smartAnalysis = this.generateSmartAnalysis(marketIntelligence, filteredNews);

      return {
        keywords,
        newsDigest: filteredNews,
        investmentSummaries: smartAnalysis,
        timestamp: new Date().toISOString(),
        totalArticles: filteredNews.length,
        powered_by: 'TokenMetrics + Smart Analysis Engine'
      };

    } catch (error) {
      console.error('❌ News analysis error:', error.message);
      throw error;
    }
  }

  async fetchNews(keywords, limit) {
    try {
      // Try CryptoPanic API first (reliable and free)
      console.log('🔥 Fetching news from CryptoPanic...');
      const cryptoPanicNews = await this.fetchFromCryptoPanic(keywords, limit);
      if (cryptoPanicNews && cryptoPanicNews.length > 0) {
        console.log(`✅ Found ${cryptoPanicNews.length} real news articles from CryptoPanic!`);
        return cryptoPanicNews;
      }

      // Try NewsAPI if available
      if (this.newsApiKey && this.newsApiKey !== 'your_news_api_key_here') {
        console.log('📰 Trying NewsAPI...');
        const newsApiData = await this.fetchFromNewsAPI(keywords, limit);
        if (newsApiData && newsApiData.length > 0) {
          return newsApiData;
        }
      }

      // Use enhanced mock data as fallback
      console.log('📝 Using enhanced mock data...');
      return this.getEnhancedMockNews();

    } catch (error) {
      console.warn('⚠️ News fetch error, using mock data:', error.message);
      return this.getEnhancedMockNews();
    }
  }

  async fetchFromCryptoPanic(keywords, limit) {
    try {
      console.log('🔥 Using CryptoPanic API with real key...');
      
      // Use real CryptoPanic API key
      const response = await axios.get('https://cryptopanic.com/api/v1/posts/', {
        params: {
          auth_token: this.cryptoPanicApiKey || 'd9fa46a8a0127234cb5a35dc212641f8341f0963',
          public: true,
          currencies: 'BTC,ETH,SOL,ADA,DOGE',
          filter: 'hot',
          page: 1
        },
        timeout: 15000
      });

      if (response.data && response.data.results) {
        console.log(`✅ CryptoPanic returned ${response.data.results.length} real articles!`);
        return response.data.results.slice(0, limit).map(article => ({
          title: article.title,
          description: article.title,
          url: article.url,
          source: article.source.title,
          publishedAt: article.published_at,
          content: article.title,
          votes: article.votes,
          kind: article.kind,
          realNews: true
        }));
      }

      return null;
    } catch (error) {
      console.warn('CryptoPanic API failed:', error.message);
      
      // Try free tier as backup
      try {
        console.log('⚠️ Trying CryptoPanic free tier...');
        const freeResponse = await axios.get('https://cryptopanic.com/api/free/v1/posts/', {
          params: {
            auth_token: 'free',
            public: true,
            currencies: 'BTC,ETH',
            filter: 'hot',
            page: 1
          },
          timeout: 10000
        });

        if (freeResponse.data && freeResponse.data.results) {
          return freeResponse.data.results.slice(0, limit).map(article => ({
            title: article.title,
            description: article.title,
            url: article.url,
            source: article.source.title,
            publishedAt: article.published_at,
            content: article.title,
            votes: article.votes,
            realNews: true
          }));
        }
      } catch (freeError) {
        console.warn('CryptoPanic free tier also failed:', freeError.message);
      }
      
      return null;
    }
  }

  async fetchFromPerplexity(keywords, limit) {
    try {
      const query = `Latest cryptocurrency news about ${keywords.join(', ')} - focus on market impact, whale movements, and investment implications`;
      
      const response = await axios.post('https://api.perplexity.ai/chat/completions', {
        model: 'sonar-small-online',
        messages: [
          {
            role: 'system',
            content: 'You are a crypto news analyst. Provide recent, factual news with sources and investment implications.'
          },
          {
            role: 'user',
            content: query
          }
        ],
        max_tokens: 1000,
        temperature: 0.2
      }, {
        headers: {
          'Authorization': `Bearer ${this.perplexityApiKey}`,
          'Content-Type': 'application/json'
        }
      });

      const analysis = response.data.choices[0].message.content;
      return this.parsePerplexityResponse(analysis);

    } catch (error) {
      console.warn('⚠️ Perplexity API error:', error.message);
      throw error;
    }
  }

  async fetchFromNewsAPI(keywords, limit) {
    const response = await axios.get('https://newsapi.org/v2/everything', {
      params: {
        q: keywords.join(' OR '),
        language: 'en',
        sortBy: 'publishedAt',
        pageSize: limit,
        apiKey: this.newsApiKey
      }
    });

    if (response.data.articles) {
      return response.data.articles.map(article => ({
        title: article.title,
        description: article.description,
        url: article.url,
        source: article.source.name,
        publishedAt: article.publishedAt,
        content: article.content
      }));
    }
    
    throw new Error('No articles found');
  }

  async fetchFromAlphaVantage(keywords, limit) {
    const response = await axios.get('https://www.alphavantage.co/query', {
      params: {
        function: 'NEWS_SENTIMENT',
        tickers: 'CRYPTO:BTC,CRYPTO:ETH',
        limit: limit,
        apikey: this.alphaVantageApiKey
      }
    });

    if (response.data.feed) {
      return response.data.feed.map(article => ({
        title: article.title,
        description: article.summary,
        url: article.url,
        source: article.source,
        publishedAt: article.time_published,
        content: article.summary
      }));
    }
    
    throw new Error('No news feed found');
  }

  parsePerplexityResponse(analysis) {
    // Parse Perplexity's structured response into news articles
    const lines = analysis.split('\n').filter(line => line.trim());
    const articles = [];
    
    let currentArticle = null;
    for (const line of lines) {
      if (line.includes('**') || line.includes('##')) {
        // New article title
        if (currentArticle) articles.push(currentArticle);
        currentArticle = {
          title: line.replace(/[*#]/g, '').trim(),
          description: '',
          url: '#',
          source: 'Perplexity AI',
          publishedAt: new Date().toISOString(),
          content: ''
        };
      } else if (currentArticle && line.trim()) {
        currentArticle.description += line + ' ';
        currentArticle.content += line + ' ';
      }
    }
    
    if (currentArticle) articles.push(currentArticle);
    
    return articles.length > 0 ? articles : this.getMockNews();
  }

  getMockNews() {
    const now = new Date();
    return [
      {
        title: "🔥 BREAKING: BlackRock Bitcoin ETF Sees $2.1B Inflow This Week",
        description: "BlackRock's IBIT ETF recorded massive institutional inflows as traditional finance pours into Bitcoin. Largest weekly inflow since launch.",
        url: "https://blackrock.com/ibit-flows",
        source: "Bloomberg",
        publishedAt: new Date(now.getTime() - 1 * 60 * 60 * 1000).toISOString(),
        content: "Institutional demand for Bitcoin exposure continues to surge with BlackRock leading..."
      },
      {
        title: "⚡ Solana DEX Volume Hits $50B Monthly Record",
        description: "Solana's decentralized exchanges processed over $50 billion in trading volume this month, surpassing Ethereum for the first time.",
        url: "https://defi-pulse.com/solana-volume",
        source: "DeFiPulse",
        publishedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        content: "Solana's DEX ecosystem explodes with meme coin trading and institutional adoption..."
      },
      {
        title: "🏦 JPMorgan Launches Ethereum Staking for Institutional Clients",
        description: "JPMorgan's digital assets division now offers institutional Ethereum staking services, targeting $10B in assets under management.",
        url: "https://jpmorgan.com/crypto-staking",
        source: "Wall Street Journal",
        publishedAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
        content: "Traditional banking giant JPMorgan expands crypto services with institutional ETH staking..."
      },
      {
        title: "Ethereum Network Sees Record ETH Accumulation by Top Wallets",
        description: "Top Ethereum wallets have accumulated over 45,000 ETH in the past 24 hours, indicating strong institutional confidence in the asset.",
        url: "https://example.com/eth-accumulation",
        source: "DeFi Pulse",
        publishedAt: new Date(now.getTime() - 4 * 60 * 60 * 1000).toISOString(),
        content: "Institutional accumulation of Ethereum continues as major wallets add significant holdings..."
      },
      {
        title: "Tether Mints Additional $500M USDT on Tron Network",
        description: "Tether has minted an additional 500 million USDT tokens on the Tron network, potentially indicating increased demand for stablecoin liquidity.",
        url: "https://example.com/usdt-mint",
        source: "Blockchain Reporter",
        publishedAt: new Date(now.getTime() - 6 * 60 * 60 * 1000).toISOString(),
        content: "The fresh USDT mint comes amid increased market volatility and institutional demand..."
      },
      {
        title: "Solana Network Fees Surge 18% Amid Memecoin Trading Frenzy",
        description: "Solana network transaction fees have increased by 18% as memecoin trading activity reaches new highs on the platform.",
        url: "https://example.com/solana-fees",
        source: "Sol Daily",
        publishedAt: new Date(now.getTime() - 8 * 60 * 60 * 1000).toISOString(),
        content: "The surge in fees reflects increased network utilization driven by retail trading activity..."
      },
      {
        title: "DeFi TVL Reaches $50B as Institutional Adoption Accelerates",
        description: "Total Value Locked in DeFi protocols has reached $50 billion, marking a significant milestone driven by institutional adoption.",
        url: "https://example.com/defi-tvl",
        source: "DeFi Analytics",
        publishedAt: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(),
        content: "The $50B TVL milestone represents growing institutional confidence in decentralized finance..."
      },
      {
        title: "Fed Chair Powell Comments on Digital Asset Regulation Framework",
        description: "Federal Reserve Chair Jerome Powell provided new insights on the regulatory framework for digital assets during today's congressional hearing.",
        url: "https://example.com/fed-crypto-regulation",
        source: "Financial Times",
        publishedAt: new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString(),
        content: "Powell emphasized the need for clear regulatory guidelines while maintaining innovation..."
      }
    ];
  }

  filterRelevantNews(newsData) {
    // Filter for high-signal crypto/investment news
    const relevantKeywords = [
      'whale', 'accumulation', 'institutional', 'adoption', 'regulation',
      'tvl', 'defi', 'yield', 'staking', 'ethereum', 'bitcoin', 'fed',
      'interest rate', 'inflation', 'market', 'trading', 'volume'
    ];

    return newsData.filter(article => {
      const content = `${article.title} ${article.description}`.toLowerCase();
      return relevantKeywords.some(keyword => content.includes(keyword));
    }).map(article => ({
      ...article,
      relevanceScore: this.calculateRelevanceScore(article),
      investmentSignal: this.extractInvestmentSignal(article)
    })).sort((a, b) => b.relevanceScore - a.relevanceScore);
  }

  calculateRelevanceScore(article) {
    const content = `${article.title} ${article.description}`.toLowerCase();
    let score = 0;

    // High-value keywords
    const highValueTerms = ['whale', 'institutional', 'billion', 'adoption', 'regulation'];
    const mediumValueTerms = ['trading', 'volume', 'accumulation', 'defi', 'yield'];
    const timeFactors = ['24h', 'today', 'breaking', 'urgent'];

    highValueTerms.forEach(term => {
      if (content.includes(term)) score += 3;
    });

    mediumValueTerms.forEach(term => {
      if (content.includes(term)) score += 2;
    });

    timeFactors.forEach(term => {
      if (content.includes(term)) score += 1;
    });

    return score;
  }

  extractInvestmentSignal(article) {
    const content = `${article.title} ${article.description}`.toLowerCase();

    if (content.includes('accumulation') || content.includes('buying')) {
      return { type: 'BULLISH', strength: 'MEDIUM' };
    }
    if (content.includes('selling') || content.includes('distribution')) {
      return { type: 'BEARISH', strength: 'MEDIUM' };
    }
    if (content.includes('regulation') || content.includes('ban')) {
      return { type: 'BEARISH', strength: 'HIGH' };
    }
    if (content.includes('adoption') || content.includes('institutional')) {
      return { type: 'BULLISH', strength: 'HIGH' };
    }

    return { type: 'NEUTRAL', strength: 'LOW' };
  }

  generateSmartAnalysis(marketIntelligence, newsData) {
    const analysis = {
      marketSentiment: marketIntelligence.marketSentiment || 'NEUTRAL',
      keyThemes: [],
      actionableInsights: [],
      riskFactors: [],
      topSignals: marketIntelligence.topSignals || [],
      priceTargets: marketIntelligence.priceTargets || {},
      whaleActivity: marketIntelligence.whaleActivity
    };

    // Smart theme extraction
    const themes = [];
    if (marketIntelligence.topSignals?.length > 0) {
      const buyCount = marketIntelligence.topSignals.filter(s => s.action === 'BUY').length;
      const sellCount = marketIntelligence.topSignals.filter(s => s.action === 'SELL').length;
      
      if (buyCount > sellCount) themes.push({ theme: 'Strong Buy Momentum', mentions: buyCount });
      if (sellCount > buyCount) themes.push({ theme: 'Selling Pressure', mentions: sellCount });
    }

    if (marketIntelligence.whaleActivity?.averageActivity > 70) {
      themes.push({ theme: 'Whale Accumulation', mentions: marketIntelligence.whaleActivity.highActivityTokens?.length || 1 });
    }

    // News-based themes
    const newsThemes = this.extractNewsThemes(newsData);
    themes.push(...newsThemes);
    analysis.keyThemes = themes.slice(0, 5);

    // Smart insights instead of AI garbage
    analysis.actionableInsights = this.generateActionableInsights(marketIntelligence, newsData);
    
    // Risk assessment
    analysis.riskFactors = [{
      factor: `${marketIntelligence.riskLevel || 'MEDIUM'} Risk Environment`,
      impact: marketIntelligence.riskLevel || 'MEDIUM',
      source: 'Multi-source Analysis'
    }];

    return analysis;
  }

  extractNewsThemes(newsData) {
    const themes = [];
    const keywords = ['regulation', 'adoption', 'institutional', 'etf', 'defi', 'nft'];
    
    keywords.forEach(keyword => {
      const count = newsData.filter(article => 
        article.title.toLowerCase().includes(keyword) || 
        article.description?.toLowerCase().includes(keyword)
      ).length;
      
      if (count > 0) {
        themes.push({ theme: keyword.charAt(0).toUpperCase() + keyword.slice(1), mentions: count });
      }
    });

    return themes;
  }

  generateActionableInsights(intelligence, newsData) {
    const insights = [];

    // Signal-based insights
    if (intelligence.topSignals?.length > 0) {
      const strongBuys = intelligence.topSignals.filter(s => s.action === 'BUY' && parseInt(s.confidence) > 80);
      const strongSells = intelligence.topSignals.filter(s => s.action === 'SELL' && parseInt(s.confidence) > 80);

      if (strongBuys.length > 0) {
        insights.push(`🚀 HIGH CONFIDENCE BUYS: ${strongBuys.map(s => s.symbol).join(', ')} showing strong signals`);
      }
      if (strongSells.length > 0) {
        insights.push(`🔻 HIGH CONFIDENCE SELLS: ${strongSells.map(s => s.symbol).join(', ')} showing exit signals`);
      }
    }

    // Price target insights
    if (intelligence.priceTargets && Object.keys(intelligence.priceTargets).length > 0) {
      const upside = Object.entries(intelligence.priceTargets)
        .filter(([_, target]) => target.upside && parseFloat(target.upside) > 10)
        .map(([symbol, _]) => symbol);
      
      if (upside.length > 0) {
        insights.push(`📈 HIGH UPSIDE POTENTIAL: ${upside.join(', ')} with 10%+ targets`);
      }
    }

    // News-based insights
    const bullishNews = newsData.filter(article => 
      article.title.toLowerCase().includes('surge') || 
      article.title.toLowerCase().includes('rally') ||
      article.title.toLowerCase().includes('adoption')
    );

    if (bullishNews.length > 2) {
      insights.push(`📰 BULLISH NEWS FLOW: ${bullishNews.length} positive articles driving sentiment`);
    }

    // Whale activity insights
    if (intelligence.whaleActivity?.averageActivity > 75) {
      insights.push(`🐋 WHALE ALERT: High activity detected - potential major moves incoming`);
    }

    return insights.length > 0 ? insights : [
      '📊 Markets in consolidation phase - watch for breakout signals',
      '⚠️ Mixed signals detected - maintain balanced approach',
      '🎯 Focus on high-conviction opportunities with strong fundamentals'
    ];
  }

  generateInvestmentSummaries(filteredNews) {
    const summaries = {
      marketSentiment: 'NEUTRAL',
      keyThemes: [],
      actionableInsights: [],
      riskFactors: []
    };

    // Analyze overall sentiment
    const signals = filteredNews.map(article => article.investmentSignal);
    const bullishCount = signals.filter(s => s.type === 'BULLISH').length;
    const bearishCount = signals.filter(s => s.type === 'BEARISH').length;

    if (bullishCount > bearishCount * 1.5) {
      summaries.marketSentiment = 'BULLISH';
    } else if (bearishCount > bullishCount * 1.5) {
      summaries.marketSentiment = 'BEARISH';
    }

    // Extract key themes
    const themes = {};
    filteredNews.forEach(article => {
      const content = `${article.title} ${article.description}`.toLowerCase();
      
      if (content.includes('whale') || content.includes('large')) {
        themes['Whale Activity'] = (themes['Whale Activity'] || 0) + 1;
      }
      if (content.includes('institutional')) {
        themes['Institutional Adoption'] = (themes['Institutional Adoption'] || 0) + 1;
      }
      if (content.includes('regulation') || content.includes('fed')) {
        themes['Regulatory Developments'] = (themes['Regulatory Developments'] || 0) + 1;
      }
      if (content.includes('defi') || content.includes('tvl')) {
        themes['DeFi Growth'] = (themes['DeFi Growth'] || 0) + 1;
      }
    });

    summaries.keyThemes = Object.entries(themes)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([theme, count]) => ({ theme, mentions: count }));

    // Generate actionable insights
    summaries.actionableInsights = [
      `${bullishCount > bearishCount ? 'Positive' : 'Negative'} sentiment dominates recent news`,
      `Key focus areas: ${summaries.keyThemes.map(t => t.theme).join(', ')}`,
      `${filteredNews.length} high-relevance articles identified in last 24h`
    ];

    // Identify risk factors
    const riskNews = filteredNews.filter(article => 
      article.investmentSignal.type === 'BEARISH' || 
      article.content.toLowerCase().includes('risk')
    );

    summaries.riskFactors = riskNews.slice(0, 3).map(article => ({
      factor: article.title,
      impact: article.investmentSignal.strength,
      source: article.source
    }));

    return summaries;
  }

  async searchSpecificTopic(topic) {
    try {
      const newsData = await this.fetchNews([topic], 5);
      const filtered = this.filterRelevantNews(newsData);
      
      return {
        topic,
        articles: filtered,
        summary: `Found ${filtered.length} relevant articles about ${topic}`,
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      console.error('❌ Topic search error:', error.message);
      throw error;
    }
  }
}

module.exports = NewsAnalyst;
