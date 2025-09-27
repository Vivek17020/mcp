const { GoogleGenerativeAI } = require('@google/generative-ai');

class GeminiAnalyzer {
  constructor() {
    this.apiKey = process.env.GEMINI_API_KEY;
    this.genAI = this.apiKey ? new GoogleGenerativeAI(this.apiKey) : null;
    this.model = this.genAI ? this.genAI.getGenerativeModel({ model: "gemini-pro" }) : null;
  }

  async enhanceWhaleAnalysis(patterns, userRole, walletAddress) {
    if (!this.model) {
      console.log('📝 Gemini API not configured, using built-in analysis');
      return this.getFallbackAnalysis(patterns, userRole);
    }

    try {
      const prompt = this.buildWhaleAnalysisPrompt(patterns, userRole, walletAddress);
      
      console.log('🤖 Enhancing whale analysis with Gemini AI...');
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const analysis = response.text();

      return this.parseGeminiResponse(analysis, userRole);

    } catch (error) {
      console.warn('⚠️ Gemini API error, using fallback:', error.message);
      return this.getFallbackAnalysis(patterns, userRole);
    }
  }

  async enhanceNewsAnalysis(newsData, investmentSummaries) {
    if (!this.model) {
      console.log('📝 Gemini API not configured, using built-in analysis');
      return this.getFallbackNewsAnalysis(newsData, investmentSummaries);
    }

    try {
      const prompt = this.buildNewsAnalysisPrompt(newsData, investmentSummaries);
      
      console.log('🤖 Enhancing news analysis with Gemini AI...');
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const analysis = response.text();

      return this.parseNewsResponse(analysis);

    } catch (error) {
      console.warn('⚠️ Gemini API error, using fallback:', error.message);
      return this.getFallbackNewsAnalysis(newsData, investmentSummaries);
    }
  }

  buildWhaleAnalysisPrompt(patterns, userRole, walletAddress) {
    return `You are an expert crypto analyst. Analyze this whale wallet data and provide insights for a ${userRole}.

WALLET DATA:
- Address: ${walletAddress}
- Total Transactions: ${patterns.totalTransactions}
- Large Transactions (>10 ETH): ${patterns.largeTransactions?.length || 0}
- Gas Spent: ${patterns.gasSpending} ETH
- Most Active Hour: ${patterns.timeAnalysis?.mostActiveHour || 'N/A'}
- Token Accumulation: ${JSON.stringify(patterns.tokenAccumulation)}
- Repeated Interactions: ${patterns.repeatedBehavior?.length || 0} addresses

ANALYSIS REQUIREMENTS:
1. Provide 3-4 key insights specific to ${userRole}s
2. Give 2-3 actionable signals (🟢 bullish, 🔴 bearish, 🟡 neutral)
3. Offer 3 specific recommendations
4. Keep responses concise and professional
5. Focus on alpha-generating insights

Format as JSON:
{
  "insights": ["insight1", "insight2", "insight3"],
  "signals": ["🟢 signal1", "🔴 signal2"],
  "recommendations": ["rec1", "rec2", "rec3"],
  "alphaScore": 1-10,
  "riskLevel": "low|medium|high"
}`;
  }

  buildNewsAnalysisPrompt(newsData, investmentSummaries) {
    const topNews = newsData.slice(0, 5).map(article => 
      `- ${article.title} (${article.source})`
    ).join('\n');

    return `You are an expert crypto market analyst. Analyze these news headlines and provide investment insights.

NEWS HEADLINES:
${topNews}

CURRENT MARKET SENTIMENT: ${investmentSummaries.marketSentiment}
KEY THEMES: ${investmentSummaries.keyThemes?.map(t => t.theme).join(', ') || 'N/A'}

ANALYSIS REQUIREMENTS:
1. Synthesize the news into 3-4 key market insights
2. Identify emerging trends and their potential impact
3. Provide specific trading/investment implications
4. Rate overall market sentiment and confidence level
5. Highlight any contrarian opportunities

Format as JSON:
{
  "marketInsights": ["insight1", "insight2", "insight3"],
  "emergingTrends": ["trend1", "trend2"],
  "tradingImplications": ["implication1", "implication2"],
  "sentimentScore": 1-10,
  "confidenceLevel": "low|medium|high",
  "contrarian": ["opportunity1", "opportunity2"]
}`;
  }

  parseGeminiResponse(response, userRole) {
    try {
      // Try to extract JSON from the response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          role: userRole,
          insights: parsed.insights || [],
          signals: parsed.signals || [],
          recommendations: parsed.recommendations || [],
          alphaScore: parsed.alphaScore || 5,
          riskLevel: parsed.riskLevel || 'medium',
          enhanced: true
        };
      }
    } catch (error) {
      console.warn('Failed to parse Gemini response as JSON:', error.message);
    }

    // Fallback to text parsing
    return this.parseTextResponse(response, userRole);
  }

  parseNewsResponse(response) {
    try {
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          marketInsights: parsed.marketInsights || [],
          emergingTrends: parsed.emergingTrends || [],
          tradingImplications: parsed.tradingImplications || [],
          sentimentScore: parsed.sentimentScore || 5,
          confidenceLevel: parsed.confidenceLevel || 'medium',
          contrarian: parsed.contrarian || [],
          enhanced: true
        };
      }
    } catch (error) {
      console.warn('Failed to parse Gemini news response as JSON:', error.message);
    }

    return this.parseNewsTextResponse(response);
  }

  parseTextResponse(response, userRole) {
    // Simple text parsing for non-JSON responses
    const lines = response.split('\n').filter(line => line.trim());
    
    return {
      role: userRole,
      insights: lines.slice(0, 3).map(line => line.replace(/^[-•*]\s*/, '')),
      signals: ['🟡 Analysis enhanced by Gemini AI'],
      recommendations: ['Continue monitoring this wallet', 'Cross-reference with market conditions'],
      enhanced: true
    };
  }

  parseNewsTextResponse(response) {
    const lines = response.split('\n').filter(line => line.trim());
    
    return {
      marketInsights: lines.slice(0, 3).map(line => line.replace(/^[-•*]\s*/, '')),
      emergingTrends: ['AI-enhanced trend analysis'],
      tradingImplications: ['Enhanced market intelligence available'],
      enhanced: true
    };
  }

  getFallbackAnalysis(patterns, userRole) {
    return {
      role: userRole,
      insights: [
        `Wallet shows ${patterns.largeTransactions?.length || 0} significant movements`,
        `Gas efficiency indicates ${parseFloat(patterns.gasSpending || 0) > 1 ? 'active' : 'moderate'} trading`,
        `Time pattern suggests ${patterns.timeAnalysis?.mostActiveHour || 'varied'} activity preference`
      ],
      signals: [
        patterns.largeTransactions?.length > 2 ? '🔴 High activity detected' : '🟢 Normal activity levels',
        patterns.tokenAccumulation?.some(t => t.trend === 'accumulating') ? '🟢 Accumulation pattern' : '🟡 Mixed signals'
      ],
      recommendations: [
        'Monitor for continued activity patterns',
        'Watch for correlation with market movements',
        'Consider position sizing based on whale activity'
      ],
      enhanced: false
    };
  }

  getFallbackNewsAnalysis(newsData, investmentSummaries) {
    return {
      marketInsights: [
        `Market sentiment: ${investmentSummaries.marketSentiment}`,
        `${newsData.length} relevant articles analyzed`,
        'Key themes identified from recent developments'
      ],
      emergingTrends: investmentSummaries.keyThemes?.map(t => t.theme) || ['Market volatility', 'Regulatory developments'],
      tradingImplications: [
        'Monitor news sentiment for market direction',
        'Consider position adjustments based on developments'
      ],
      enhanced: false
    };
  }

  async generateCustomInsight(query, context = {}) {
    if (!this.model) {
      return {
        response: "Gemini AI not configured. Please add your API key to enable enhanced insights.",
        enhanced: false
      };
    }

    try {
      const prompt = `You are a crypto market expert. Answer this query with specific, actionable insights:

QUERY: ${query}

CONTEXT: ${JSON.stringify(context)}

Provide a concise, professional response with specific recommendations where applicable.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      
      return {
        response: response.text(),
        enhanced: true
      };

    } catch (error) {
      console.warn('⚠️ Gemini custom insight error:', error.message);
      return {
        response: "Unable to generate enhanced insight at this time. Please try again.",
        enhanced: false
      };
    }
  }
}

module.exports = GeminiAnalyzer;
