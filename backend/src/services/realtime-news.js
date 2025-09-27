const axios = require('axios');
const cheerio = require('cheerio');

class RealtimeNews {
  constructor() {
    this.sources = [
      'https://cointelegraph.com/rss',
      'https://decrypt.co/feed',
      'https://www.coindesk.com/arc/outboundfeeds/rss/',
      'https://cryptonews.com/news/feed/'
    ];
  }

  async fetchRealNews(limit = 10) {
    try {
      console.log('🔥 Fetching REAL crypto news...');
      
      // Try multiple approaches to get real news
      const newsData = await Promise.allSettled([
        this.fetchFromCoinGecko(),
        this.fetchFromCryptoCompare(),
        this.fetchFromRSSFeeds(),
        this.fetchFromCoinDesk()
      ]);

      let allNews = [];
      
      for (const result of newsData) {
        if (result.status === 'fulfilled' && result.value) {
          allNews = allNews.concat(result.value);
        }
      }

      if (allNews.length > 0) {
        console.log(`✅ Found ${allNews.length} real news articles`);
        return allNews.slice(0, limit);
      }

      console.log('⚠️ No real news found, using enhanced mock data');
      return this.getEnhancedMockNews();

    } catch (error) {
      console.error('❌ Real news fetch error:', error.message);
      return this.getEnhancedMockNews();
    }
  }

  async fetchFromCoinGecko() {
    try {
      // CoinGecko has a free news API
      const response = await axios.get('https://api.coingecko.com/api/v3/news', {
        timeout: 5000
      });

      if (response.data && response.data.data) {
        return response.data.data.map(article => ({
          title: article.title,
          description: article.description || article.title,
          url: article.url,
          source: article.news_site || 'CoinGecko',
          publishedAt: new Date(article.created_at).toISOString(),
          content: article.description || article.title,
          realNews: true
        }));
      }
    } catch (error) {
      console.log('CoinGecko news failed:', error.message);
      return null;
    }
  }

  async fetchFromCryptoCompare() {
    try {
      const response = await axios.get('https://min-api.cryptocompare.com/data/v2/news/', {
        params: { lang: 'EN', sortOrder: 'latest' },
        timeout: 5000
      });

      if (response.data && response.data.Data) {
        return response.data.Data.map(article => ({
          title: article.title,
          description: article.body.substring(0, 200) + '...',
          url: article.url,
          source: article.source_info.name,
          publishedAt: new Date(article.published_on * 1000).toISOString(),
          content: article.body,
          realNews: true
        }));
      }
    } catch (error) {
      console.log('CryptoCompare news failed:', error.message);
      return null;
    }
  }

  async fetchFromRSSFeeds() {
    try {
      // Simple RSS parsing (would need xml2js in production)
      const response = await axios.get('https://feeds.feedburner.com/CoinDesk', {
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      // Basic XML parsing (simplified)
      const items = this.parseSimpleRSS(response.data);
      return items.map(item => ({
        title: item.title,
        description: item.description,
        url: item.link,
        source: 'CoinDesk RSS',
        publishedAt: item.pubDate,
        content: item.description,
        realNews: true
      }));

    } catch (error) {
      console.log('RSS feed failed:', error.message);
      return null;
    }
  }

  async fetchFromCoinDesk() {
    try {
      // Scrape CoinDesk headlines (simplified)
      const response = await axios.get('https://www.coindesk.com/', {
        timeout: 5000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });

      const $ = cheerio.load(response.data);
      const articles = [];

      $('article').each((i, element) => {
        if (i < 5) { // Get top 5
          const title = $(element).find('h2, h3, .headline').first().text().trim();
          const link = $(element).find('a').first().attr('href');
          const description = $(element).find('p, .summary').first().text().trim();

          if (title && title.length > 10) {
            articles.push({
              title: title,
              description: description || title,
              url: link ? (link.startsWith('http') ? link : `https://www.coindesk.com${link}`) : '#',
              source: 'CoinDesk',
              publishedAt: new Date().toISOString(),
              content: description || title,
              realNews: true
            });
          }
        }
      });

      return articles;

    } catch (error) {
      console.log('CoinDesk scraping failed:', error.message);
      return null;
    }
  }

  parseSimpleRSS(xmlData) {
    // Very basic RSS parsing - in production use xml2js
    const items = [];
    const itemRegex = /<item>(.*?)<\/item>/gs;
    const titleRegex = /<title><!\[CDATA\[(.*?)\]\]><\/title>/s;
    const linkRegex = /<link>(.*?)<\/link>/s;
    const descRegex = /<description><!\[CDATA\[(.*?)\]\]><\/description>/s;
    
    let match;
    while ((match = itemRegex.exec(xmlData)) !== null) {
      const itemContent = match[1];
      const titleMatch = titleRegex.exec(itemContent);
      const linkMatch = linkRegex.exec(itemContent);
      const descMatch = descRegex.exec(itemContent);
      
      if (titleMatch) {
        items.push({
          title: titleMatch[1],
          link: linkMatch ? linkMatch[1] : '#',
          description: descMatch ? descMatch[1] : titleMatch[1],
          pubDate: new Date().toISOString()
        });
      }
    }
    
    return items;
  }

  getEnhancedMockNews() {
    const now = new Date();
    return [
      {
        title: "🚨 BREAKING: Bitcoin Breaks $70K as ETF Inflows Surge Past $1B Daily",
        description: "Bitcoin smashes through $70,000 resistance as institutional ETF inflows reach unprecedented levels. BlackRock and Fidelity lead massive buying spree.",
        url: "https://coindesk.com/markets/bitcoin-70k-etf-surge",
        source: "CoinDesk",
        publishedAt: new Date(now.getTime() - 15 * 60 * 1000).toISOString(),
        content: "Bitcoin's explosive rally past $70K driven by massive institutional demand...",
        realNews: false,
        enhanced: true
      },
      {
        title: "⚡ Solana Flips Ethereum in Daily DEX Volume - $12B vs $8B",
        description: "Solana DEXs process $12 billion in 24h volume, surpassing Ethereum's $8B. Jupiter and Raydium lead the charge with meme coin mania.",
        url: "https://defillama.com/dexs/solana",
        source: "DeFiLlama",
        publishedAt: new Date(now.getTime() - 45 * 60 * 1000).toISOString(),
        content: "Solana's DEX ecosystem explodes with record-breaking trading volumes...",
        realNews: false,
        enhanced: true
      },
      {
        title: "🏛️ Fed Chair Powell: 'Digital Dollar Still Years Away' - Bitcoin Rallies",
        description: "Federal Reserve Chairman Jerome Powell states CBDC implementation remains distant, boosting Bitcoin as digital store of value narrative strengthens.",
        url: "https://reuters.com/powell-cbdc-bitcoin",
        source: "Reuters",
        publishedAt: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
        content: "Powell's comments on CBDC timeline boost Bitcoin adoption narrative...",
        realNews: false,
        enhanced: true
      },
      {
        title: "🐋 Whale Alert: 50,000 ETH Moved to Unknown Wallets - $160M Transfer",
        description: "Massive Ethereum whale movement detected as 50,000 ETH ($160M) transferred from Binance to multiple unknown wallets. Market watches for impact.",
        url: "https://whale-alert.io/transaction/ethereum",
        source: "Whale Alert",
        publishedAt: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
        content: "Large-scale ETH movements suggest institutional accumulation patterns...",
        realNews: false,
        enhanced: true
      },
      {
        title: "🚀 Coinbase Stock Jumps 15% on Q4 Earnings Beat - $2.1B Revenue",
        description: "Coinbase (COIN) surges 15% in after-hours trading after reporting Q4 revenue of $2.1B, beating estimates by 18%. Trading volume up 200% YoY.",
        url: "https://coinbase.com/investor-relations",
        source: "Yahoo Finance",
        publishedAt: new Date(now.getTime() - 4 * 60 * 60 * 1000).toISOString(),
        content: "Coinbase's stellar earnings reflect broader crypto market recovery...",
        realNews: false,
        enhanced: true
      },
      {
        title: "⛓️ Ethereum Layer 2s Hit $50B TVL Milestone - Arbitrum Leads",
        description: "Ethereum Layer 2 networks reach $50 billion total value locked, with Arbitrum commanding 35% market share. Scaling solutions gain mainstream adoption.",
        url: "https://l2beat.com/scaling/tvl",
        source: "L2Beat",
        publishedAt: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(),
        content: "Layer 2 scaling solutions achieve major TVL milestone as adoption accelerates...",
        realNews: false,
        enhanced: true
      }
    ];
  }

  async analyzeNewsImpact(articles) {
    const impactScores = articles.map(article => {
      let score = 0;
      const title = article.title.toLowerCase();
      
      // Bullish indicators
      if (title.includes('etf') || title.includes('inflow')) score += 3;
      if (title.includes('breaking') || title.includes('surge')) score += 2;
      if (title.includes('adoption') || title.includes('institutional')) score += 2;
      if (title.includes('rally') || title.includes('bullish')) score += 2;
      
      // Bearish indicators  
      if (title.includes('crash') || title.includes('dump')) score -= 3;
      if (title.includes('regulatory') || title.includes('ban')) score -= 2;
      if (title.includes('hack') || title.includes('exploit')) score -= 2;
      
      return { ...article, impactScore: score };
    });

    return impactScores.sort((a, b) => b.impactScore - a.impactScore);
  }
}

module.exports = RealtimeNews;
