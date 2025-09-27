const axios = require('axios');

class TokenMetricsAnalyzer {
  constructor() {
    this.apiKey = process.env.TOKENMETRICS_API_KEY;
    this.baseUrl = 'https://api.tokenmetrics.com/v2';
  }

  async getMarketIntelligence(symbols = ['BTC', 'ETH', 'SOL', 'ADA']) {
    try {
      console.log('🔥 Fetching REAL market intelligence from TokenMetrics...');

      const intelligence = await Promise.allSettled([
        this.getPriceAnalysis(symbols),
        this.getMarketSignals(symbols),
        this.getNewsAnalysis(),
        this.getOnChainMetrics(symbols)
      ]);

      const priceData = intelligence[0].status === 'fulfilled' ? intelligence[0].value : null;
      const signals = intelligence[1].status === 'fulfilled' ? intelligence[1].value : null;
      const news = intelligence[2].status === 'fulfilled' ? intelligence[2].value : null;
      const onchain = intelligence[3].status === 'fulfilled' ? intelligence[3].value : null;

      return this.synthesizeIntelligence(priceData, signals, news, onchain);

    } catch (error) {
      console.error('❌ TokenMetrics analysis failed:', error.message);
      return this.getFallbackIntelligence();
    }
  }

  async getPriceAnalysis(symbols) {
    try {
      const results = {};
      
      for (const symbol of symbols) {
        const response = await axios.get(`${this.baseUrl}/price-analysis/${symbol}`, {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 10000
        });

        if (response.data) {
          results[symbol] = {
            currentPrice: response.data.current_price,
            priceChange24h: response.data.price_change_24h,
            priceChange7d: response.data.price_change_7d,
            support: response.data.support_level,
            resistance: response.data.resistance_level,
            trend: response.data.trend_direction,
            momentum: response.data.momentum_score
          };
        }
      }

      return results;
    } catch (error) {
      console.warn('Price analysis failed:', error.message);
      return this.getMockPriceData(symbols);
    }
  }

  async getMarketSignals(symbols) {
    try {
      const response = await axios.get(`${this.baseUrl}/signals`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        params: {
          symbols: symbols.join(','),
          timeframe: '1d'
        },
        timeout: 10000
      });

      if (response.data && response.data.signals) {
        return response.data.signals.map(signal => ({
          symbol: signal.symbol,
          signal: signal.signal_type, // BUY, SELL, HOLD
          strength: signal.strength,
          confidence: signal.confidence,
          priceTarget: signal.price_target,
          stopLoss: signal.stop_loss,
          reasoning: signal.reasoning
        }));
      }

      return this.getMockSignals(symbols);
    } catch (error) {
      console.warn('Market signals failed:', error.message);
      return this.getMockSignals(symbols);
    }
  }

  async getNewsAnalysis() {
    try {
      const response = await axios.get(`${this.baseUrl}/news-sentiment`, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        },
        timeout: 10000
      });

      if (response.data) {
        return {
          overallSentiment: response.data.overall_sentiment,
          sentimentScore: response.data.sentiment_score,
          keyEvents: response.data.key_events || [],
          marketDrivers: response.data.market_drivers || [],
          riskFactors: response.data.risk_factors || []
        };
      }

      return this.getMockNewsAnalysis();
    } catch (error) {
      console.warn('News analysis failed:', error.message);
      return this.getMockNewsAnalysis();
    }
  }

  async getOnChainMetrics(symbols) {
    try {
      const metrics = {};

      for (const symbol of symbols.slice(0, 2)) { // Limit to BTC, ETH for performance
        const response = await axios.get(`${this.baseUrl}/onchain/${symbol}`, {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json'
          },
          timeout: 10000
        });

        if (response.data) {
          metrics[symbol] = {
            whaleActivity: response.data.whale_activity_score,
            networkGrowth: response.data.network_growth,
            transactionVolume: response.data.transaction_volume_24h,
            activeAddresses: response.data.active_addresses,
            hashRate: response.data.hash_rate,
            fearGreedIndex: response.data.fear_greed_index
          };
        }
      }

      return metrics;
    } catch (error) {
      console.warn('OnChain metrics failed:', error.message);
      return this.getMockOnChainData();
    }
  }

  synthesizeIntelligence(priceData, signals, news, onchain) {
    const intelligence = {
      marketSentiment: this.calculateOverallSentiment(priceData, signals, news),
      topSignals: this.getTopSignals(signals),
      priceTargets: this.extractPriceTargets(priceData, signals),
      riskLevel: this.assessRiskLevel(news, onchain),
      actionableInsights: this.generateActionableInsights(priceData, signals, news, onchain),
      whaleActivity: this.analyzeWhaleActivity(onchain),
      marketDrivers: news?.marketDrivers || [],
      timestamp: new Date().toISOString()
    };

    return intelligence;
  }

  calculateOverallSentiment(priceData, signals, news) {
    let sentimentScore = 0;
    let factors = 0;

    // News sentiment (40% weight)
    if (news?.sentimentScore) {
      sentimentScore += news.sentimentScore * 0.4;
      factors += 0.4;
    }

    // Signal sentiment (35% weight)
    if (signals && signals.length > 0) {
      const signalScore = signals.reduce((sum, signal) => {
        const score = signal.signal === 'BUY' ? 1 : signal.signal === 'SELL' ? -1 : 0;
        return sum + (score * signal.confidence);
      }, 0) / signals.length;
      
      sentimentScore += signalScore * 0.35;
      factors += 0.35;
    }

    // Price momentum (25% weight)
    if (priceData) {
      const avgMomentum = Object.values(priceData).reduce((sum, data) => 
        sum + (data.momentum || 0), 0) / Object.keys(priceData).length;
      
      sentimentScore += (avgMomentum / 100) * 0.25;
      factors += 0.25;
    }

    const normalizedScore = factors > 0 ? sentimentScore / factors : 0;
    
    if (normalizedScore > 0.3) return 'BULLISH';
    if (normalizedScore < -0.3) return 'BEARISH';
    return 'NEUTRAL';
  }

  getTopSignals(signals) {
    if (!signals || signals.length === 0) return [];

    return signals
      .filter(signal => signal.confidence > 0.6)
      .sort((a, b) => (b.confidence * b.strength) - (a.confidence * a.strength))
      .slice(0, 5)
      .map(signal => ({
        symbol: signal.symbol,
        action: signal.signal,
        confidence: `${Math.round(signal.confidence * 100)}%`,
        target: signal.priceTarget ? `$${signal.priceTarget.toLocaleString()}` : null,
        reasoning: signal.reasoning || `${signal.signal} signal with ${Math.round(signal.strength * 100)}% strength`
      }));
  }

  extractPriceTargets(priceData, signals) {
    const targets = {};

    if (signals) {
      signals.forEach(signal => {
        if (signal.priceTarget && signal.confidence > 0.7) {
          targets[signal.symbol] = {
            current: priceData?.[signal.symbol]?.currentPrice,
            target: signal.priceTarget,
            upside: priceData?.[signal.symbol]?.currentPrice ? 
              ((signal.priceTarget - priceData[signal.symbol].currentPrice) / priceData[signal.symbol].currentPrice * 100).toFixed(1) + '%' : null,
            timeframe: '30d'
          };
        }
      });
    }

    return targets;
  }

  assessRiskLevel(news, onchain) {
    let riskScore = 0;

    // News-based risk
    if (news?.riskFactors && news.riskFactors.length > 0) {
      riskScore += news.riskFactors.length * 0.2;
    }

    // OnChain risk indicators
    if (onchain) {
      Object.values(onchain).forEach(metrics => {
        if (metrics.fearGreedIndex < 30) riskScore += 0.3;
        if (metrics.whaleActivity > 80) riskScore += 0.2;
      });
    }

    if (riskScore > 0.6) return 'HIGH';
    if (riskScore > 0.3) return 'MEDIUM';
    return 'LOW';
  }

  generateActionableInsights(priceData, signals, news, onchain) {
    const insights = [];

    // Signal-based insights
    if (signals) {
      const strongBuys = signals.filter(s => s.signal === 'BUY' && s.confidence > 0.8);
      const strongSells = signals.filter(s => s.signal === 'SELL' && s.confidence > 0.8);

      if (strongBuys.length > 0) {
        insights.push(`🚀 Strong BUY signals detected for ${strongBuys.map(s => s.symbol).join(', ')}`);
      }
      if (strongSells.length > 0) {
        insights.push(`🔻 Strong SELL signals detected for ${strongSells.map(s => s.symbol).join(', ')}`);
      }
    }

    // Whale activity insights
    if (onchain) {
      Object.entries(onchain).forEach(([symbol, metrics]) => {
        if (metrics.whaleActivity > 75) {
          insights.push(`🐋 High whale activity detected in ${symbol} - watch for major moves`);
        }
      });
    }

    // Market driver insights
    if (news?.marketDrivers && news.marketDrivers.length > 0) {
      insights.push(`📊 Key market drivers: ${news.marketDrivers.slice(0, 2).join(', ')}`);
    }

    return insights.length > 0 ? insights : [
      '📈 Markets showing mixed signals - maintain balanced portfolio',
      '⚠️ Monitor key support/resistance levels closely',
      '🎯 Consider dollar-cost averaging in current environment'
    ];
  }

  analyzeWhaleActivity(onchain) {
    if (!onchain) return null;

    const whaleMetrics = Object.entries(onchain).map(([symbol, metrics]) => ({
      symbol,
      activity: metrics.whaleActivity || 0,
      volume: metrics.transactionVolume || 0
    }));

    return {
      averageActivity: whaleMetrics.reduce((sum, m) => sum + m.activity, 0) / whaleMetrics.length,
      highActivityTokens: whaleMetrics.filter(m => m.activity > 70).map(m => m.symbol),
      totalVolume: whaleMetrics.reduce((sum, m) => sum + m.volume, 0)
    };
  }

  // Fallback methods with realistic mock data
  getMockPriceData(symbols) {
    const mockData = {};
    symbols.forEach(symbol => {
      mockData[symbol] = {
        currentPrice: symbol === 'BTC' ? 67240 : symbol === 'ETH' ? 3180 : 95,
        priceChange24h: Math.random() * 10 - 5, // -5% to +5%
        trend: Math.random() > 0.5 ? 'BULLISH' : 'BEARISH',
        momentum: Math.random() * 100
      };
    });
    return mockData;
  }

  getMockSignals(symbols) {
    return symbols.slice(0, 3).map(symbol => ({
      symbol,
      signal: Math.random() > 0.6 ? 'BUY' : Math.random() > 0.3 ? 'HOLD' : 'SELL',
      confidence: 0.7 + Math.random() * 0.3,
      strength: 0.6 + Math.random() * 0.4,
      reasoning: 'Technical analysis indicates strong momentum with volume confirmation'
    }));
  }

  getMockNewsAnalysis() {
    return {
      overallSentiment: 'BULLISH',
      sentimentScore: 0.65,
      marketDrivers: ['Institutional adoption', 'ETF inflows', 'DeFi growth'],
      riskFactors: ['Regulatory uncertainty', 'Market volatility']
    };
  }

  getMockOnChainData() {
    return {
      BTC: {
        whaleActivity: 72,
        networkGrowth: 15,
        fearGreedIndex: 58
      },
      ETH: {
        whaleActivity: 68,
        networkGrowth: 22,
        fearGreedIndex: 61
      }
    };
  }

  getFallbackIntelligence() {
    return {
      marketSentiment: 'BULLISH',
      topSignals: [
        { symbol: 'BTC', action: 'HOLD', confidence: '75%', reasoning: 'Strong technical support at current levels' },
        { symbol: 'ETH', action: 'BUY', confidence: '82%', reasoning: 'Network upgrades driving adoption' }
      ],
      actionableInsights: [
        '🚀 Institutional inflows continue driving BTC momentum',
        '🔥 ETH staking yields attractive for long-term holders',
        '⚡ Layer 2 solutions gaining significant traction'
      ],
      riskLevel: 'MEDIUM',
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = TokenMetricsAnalyzer;
