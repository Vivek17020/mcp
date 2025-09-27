"use client"

import { useState, useEffect, useRef } from "react"
import { Menu, Plus, Settings, Send, User, MessageSquare, ChevronLeft, ChevronRight, X, Bot, TrendingUp, Wallet, Globe } from "lucide-react"

interface Message {
  id: string
  type: 'user' | 'assistant'
  content: string
  timestamp: Date
  analysis?: any
  suggestions?: string[]
}

interface Chat {
  id: string
  title: string
  preview: string
  time: string
  initials: string
  messages: Message[]
}

export default function AikikoPage() {
  const [currentChatId, setCurrentChatId] = useState('1')
  const [inputMessage, setInputMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showRightPanel, setShowRightPanel] = useState(true)
  const [whaleSettings, setWhaleSettings] = useState({
    minTransactionAmount: 100000, // $100K minimum
    trackingWallets: 50,
    updateInterval: 150, // seconds
    walletType: 'institutional' // institutional, retail, all
  })
  const [alphaSettings, setAlphaSettings] = useState({
    analysisDepth: 'professional', // basic, professional, expert
    riskTolerance: 'medium', // low, medium, high
    updateInterval: 180, // seconds
    focusAssets: ['BTC', 'ETH', 'SOL', 'ADA']
  })
  const [userRole, setUserRole] = useState<'trader' | 'investor' | 'analyst'>('trader')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const [chats, setChats] = useState<Chat[]>([
    { 
      id: '1', 
      title: 'New chat', 
      preview: 'Ask anything to Aikiko…', 
      time: 'now', 
      initials: 'AI',
      messages: [{
        id: 'welcome',
        type: 'assistant',
        content: `Hi! I'm Aikiko, your crypto intelligence agent. I can analyze whale wallets and provide market news insights tailored for ${userRole}s.`,
        timestamp: new Date(),
        suggestions: [
          'Analyze wallet: 0xd8da6bf26964af9d7eed9e03e53415d37aa96045',
          'Show me latest crypto news',
          'What\'s the market sentiment?'
        ]
      }]
    },
    {
      id: 'whale-tracker',
      title: '🐋 Whale Tracker',
      preview: 'Live whale movement alerts...',
      time: 'live',
      initials: '🐋',
      messages: [{
        id: 'whale-welcome',
        type: 'assistant',
        content: `🐋 **Whale Tracker Agent - LIVE FEED**\n\nMonitoring large wallet movements and providing real-time alerts. This agent automatically scans for significant transactions and whale activity patterns.\n\n⚡ **Auto-updates every 2-3 minutes**\n📊 **Tracking 50+ major wallets**\n🎯 **Minimum threshold: $100K+ movements**`,
        timestamp: new Date(),
      }]
    },
    {
      id: 'alpha-analyzer',
      title: '📊 Alpha Analyzer',
      preview: 'Market intelligence reports...',
      time: 'live',
      initials: '📊',
      messages: [{
        id: 'alpha-welcome',
        type: 'assistant',
        content: `📊 **Alpha Analyzer Agent - LIVE FEED**\n\nProviding continuous market intelligence, sentiment analysis, and actionable insights from multiple data sources.\n\n🔥 **TokenMetrics Integration**\n📰 **News Sentiment Analysis**\n💎 **Alpha Opportunities**\n⚡ **Auto-reports every 2-3 minutes**`,
        timestamp: new Date(),
      }]
    }
  ])

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chats])

  const fetchWhaleUpdates = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/whale-discovery/active-alerts', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const data = await response.json();
        addWhaleAlert(data.data);
      }
    } catch (error) {
      console.log('Whale update failed, using mock data');
      addMockWhaleAlert();
    }
  };

  const fetchAlphaUpdates = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/tokenmetrics/market-pulse', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      
      if (response.ok) {
        const data = await response.json();
        addAlphaReport(data.data);
      }
    } catch (error) {
      console.log('Alpha update failed, using mock data');
      addMockAlphaReport();
    }
  };

  // Auto-feed setup
  useEffect(() => {
    // Initial fetch after 5 seconds
    setTimeout(() => {
      fetchWhaleUpdates();
      fetchAlphaUpdates();
    }, 5000);

    // Set up intervals for auto-updates
    const whaleInterval = setInterval(fetchWhaleUpdates, whaleSettings.updateInterval * 1000);
    const alphaInterval = setInterval(fetchAlphaUpdates, alphaSettings.updateInterval * 1000);

    return () => {
      clearInterval(whaleInterval);
      clearInterval(alphaInterval);
    };
  }, [whaleSettings.updateInterval, alphaSettings.updateInterval])

  const getCurrentChat = () => chats.find(chat => chat.id === currentChatId) || chats[0]

  const sendMessage = async (message: string) => {
    if (!message.trim() || isLoading) return

    setIsLoading(true)
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: message,
      timestamp: new Date()
    }

    // Add user message immediately
    setChats(prevChats => 
      prevChats.map(chat => 
        chat.id === currentChatId 
          ? { ...chat, messages: [...chat.messages, userMessage] }
          : chat
      )
    )

    setInputMessage('')

    try {
      // Call the backend orchestrator
      const response = await fetch('http://localhost:3001/api/orchestrator/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message,
          userRole,
          context: {}
        })
      })

      if (!response.ok) {
        throw new Error('Failed to get response from Aikiko')
      }

      const data = await response.json()
      
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: data.data.response.message,
        timestamp: new Date(),
        analysis: data.data.response.analysis,
        suggestions: data.data.response.suggestions
      }

      // Add assistant message
      setChats(prevChats => 
        prevChats.map(chat => 
          chat.id === currentChatId 
            ? { 
                ...chat, 
                messages: [...chat.messages, assistantMessage],
                title: message.length > 30 ? message.substring(0, 30) + '...' : message,
                preview: assistantMessage.content.length > 50 ? assistantMessage.content.substring(0, 50) + '...' : assistantMessage.content,
                time: 'now'
              }
            : chat
        )
      )

    } catch (error) {
      console.error('Error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: 'Sorry, I encountered an error. Please try again.',
        timestamp: new Date()
      }

      setChats(prevChats => 
        prevChats.map(chat => 
          chat.id === currentChatId 
            ? { ...chat, messages: [...chat.messages, errorMessage] }
            : chat
        )
      )
    } finally {
      setIsLoading(false)
    }
  }

  const handleSuggestionClick = (suggestion: string) => {
    sendMessage(suggestion)
  }

  const createNewChat = () => {
    const newChatId = Date.now().toString()
    const newChat: Chat = {
      id: newChatId,
      title: 'New chat',
      preview: 'Ask anything to Aikiko…',
      time: 'now',
      initials: 'AI',
      messages: [{
        id: 'welcome-' + newChatId,
        type: 'assistant',
        content: `Hi! I'm Aikiko, your crypto intelligence agent. I can analyze whale wallets and provide market news insights tailored for ${userRole}s.`,
        timestamp: new Date(),
        suggestions: [
          'Analyze wallet: 0xd8da6bf26964af9d7eed9e03e53415d37aa96045',
          'Show me latest crypto news',
          'What\'s the market sentiment?'
        ]
      }]
    }

    setChats(prev => [newChat, ...prev])
    setCurrentChatId(newChatId)
  }

  const addWhaleAlert = (data: any) => {
    const whaleMessage: Message = {
      id: Date.now().toString(),
      type: 'assistant',
      content: formatWhaleAlert(data),
      timestamp: new Date()
    };

    setChats(prevChats => 
      prevChats.map(chat => 
        chat.id === 'whale-tracker'
          ? { ...chat, messages: [...chat.messages, whaleMessage] }
          : chat
      )
    );
  };

  const addAlphaReport = (data: any) => {
    const alphaMessage: Message = {
      id: Date.now().toString(),
      type: 'assistant',
      content: formatAlphaReport(data),
      timestamp: new Date()
    };

    setChats(prevChats => 
      prevChats.map(chat => 
        chat.id === 'alpha-analyzer'
          ? { ...chat, messages: [...chat.messages, alphaMessage] }
          : chat
      )
    );
  };

  const addMockWhaleAlert = () => {
    const alerts = [
      {
        title: "🚨 MASSIVE WHALE MOVEMENT",
        wallet: "0x742d35cc6670c0532925a3b8d11e8f7c8a8e8c4b",
        amount: "$15.2M ETH",
        direction: "Coinbase → Cold Storage",
        analysis: "Likely institutional accumulation pattern",
        impact: "BULLISH"
      },
      {
        title: "⚡ WHALE ARBITRAGE DETECTED",
        wallet: "0x8315177ab297ba92a06054ce80a67ed4dbd7ed3a",
        amount: "$8.7M USDC",
        direction: "Multi-exchange swap",
        analysis: "Cross-exchange arbitrage opportunity",
        impact: "NEUTRAL"
      }
    ];

    const randomAlert = alerts[Math.floor(Math.random() * alerts.length)];
    addWhaleAlert(randomAlert);
  };

  const addMockAlphaReport = () => {
    const reports = [
      {
        title: "📊 MARKET INTELLIGENCE REPORT",
        sentiment: Math.random() > 0.5 ? "BULLISH" : "BEARISH",
        btc_target: 72500 + Math.random() * 10000,
        eth_target: 3200 + Math.random() * 800,
        key_signals: ["Institutional inflow surge", "DeFi TVL growth", "Layer 2 adoption"],
        risk_level: "MEDIUM"
      }
    ];

    const report = reports[0];
    report.sentiment = Math.random() > 0.5 ? "BULLISH" : "BEARISH";
    addAlphaReport(report);
  };

  const formatWhaleAlert = (data: any) => {
    return `🚨 **${data.title}**\n\n` +
           `💰 **Amount**: ${data.amount}\n` +
           `📍 **Movement**: ${data.direction}\n` +
           `🔍 **Wallet**: \`${data.wallet}\`\n\n` +
           `**Analysis**: ${data.analysis}\n` +
           `**Market Impact**: ${data.impact === 'BULLISH' ? '🟢' : data.impact === 'BEARISH' ? '🔴' : '🟡'} ${data.impact}\n\n` +
           `*Auto-generated at ${new Date().toLocaleTimeString()}*`;
  };

  const formatAlphaReport = (data: any) => {
    return `📊 **${data.title}**\n\n` +
           `**Overall Sentiment**: ${data.sentiment === 'BULLISH' ? '🟢' : '🔴'} ${data.sentiment}\n\n` +
           `🎯 **Price Targets**:\n` +
           `• BTC: $${data.btc_target?.toLocaleString() || '70,000'}\n` +
           `• ETH: $${data.eth_target?.toLocaleString() || '3,500'}\n\n` +
           `📈 **Key Signals**:\n` +
           data.key_signals?.map((signal: string) => `• ${signal}`).join('\n') +
           `\n\n**Risk Level**: ${data.risk_level}\n\n` +
           `*Powered by TokenMetrics • ${new Date().toLocaleTimeString()}*`;
  };

  return (
    <div 
      className="h-screen flex bg-[#0a0a0a] text-white overflow-hidden" 
      style={{
        background: "radial-gradient(1200px 600px at 20% -10%, rgba(251,75,55,0.15), transparent), radial-gradient(800px 400px at 100% 0%, rgba(255,87,34,0.15), transparent), #0a0a0a"
      }}
    >
      
      {/* Left Sidebar - ChatGPT Style */}
      <aside className="w-72 bg-[#18181a] border-r border-[#23232a] flex flex-col h-full">
        {/* Header */}
        <div className="flex items-center gap-2 px-4 h-16 border-b border-[#23232a]">
          <button
            onClick={createNewChat}
            className="flex items-center gap-2 w-full py-2 px-3 rounded-md bg-[#21212a] hover:bg-[#23232a] text-white font-medium text-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Chat
          </button>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
          {chats.map((chat) => (
            <button
              key={chat.id}
              onClick={() => setCurrentChatId(chat.id)}
              className={`group flex items-center w-full px-3 py-2 rounded-md text-left transition-colors text-white text-sm font-normal ${
                currentChatId === chat.id
                  ? 'bg-[#23232a] border border-[#35353e] shadow-inner'
                  : 'hover:bg-[#23232a] border border-transparent'
              }`}
            >
              <span className="flex items-center justify-center h-7 w-7 rounded bg-[#23232a] text-xs font-semibold mr-3">
                {chat.initials}
              </span>
              <span className="flex-1 min-w-0">
                <span className="block font-medium truncate">{chat.title}</span>
                <span className="block text-xs text-white/50 truncate">{chat.preview}</span>
              </span>
              <span className="ml-2 text-xs text-white/30">{chat.time}</span>
            </button>
          ))}
        </div>

        {/* Footer: Role Selector */}
        <div className="px-4 py-3 border-t border-[#23232a] bg-[#18181a]">
          <div className="flex items-center gap-2">
            <span className="text-xs text-white/40">Role:</span>
            {(['trader', 'investor', 'analyst'] as const).map((role) => (
              <button
                key={role}
                onClick={() => setUserRole(role)}
                className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                  userRole === role
                    ? 'bg-[#35353e] text-white'
                    : 'text-white/50 hover:bg-[#23232a]'
                }`}
              >
                {role.charAt(0).toUpperCase() + role.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Header */}
        <div className="h-16 border-b border-white/10 flex items-center justify-between px-6 bg-black/30 backdrop-blur">
          <div>
            <h1 className="text-xl font-semibold">Chat with Aikiko</h1>
            <p className="text-sm text-white/60">Crypto Intelligence Agent</p>
          </div>
          <div className="flex items-center gap-2">
            <div className={`px-3 py-1 rounded-full text-xs font-medium ${
              userRole === 'trader' ? 'bg-blue-500/20 text-blue-400' :
              userRole === 'investor' ? 'bg-green-500/20 text-green-400' :
              'bg-purple-500/20 text-purple-400'
            }`}>
              {userRole.charAt(0).toUpperCase() + userRole.slice(1)}
            </div>
                      </div>
                    </div>

        {/* Messages Area - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {getCurrentChat().messages.map((message) => (
              <div key={message.id} className={`flex items-start gap-4 ${message.type === 'user' ? 'justify-end' : ''}`}>
                {message.type === 'assistant' && (
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-orange-500 to-red-500 text-white flex items-center justify-center flex-shrink-0">
                    <Bot className="w-5 h-5" />
              </div>
            )}

                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  message.type === 'user' 
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white ml-auto' 
                    : 'bg-white/10 border border-white/20'
                }`}>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  
                  {/* Analysis Results */}
                  {message.analysis && (
                    <div className="mt-4 space-y-3">
                      {message.analysis.patterns && (
                        <div className="border border-orange-500/30 rounded-xl p-4 bg-gradient-to-r from-orange-500/20 to-red-500/20">
                          <h4 className="text-lg font-bold mb-3 text-orange-400 flex items-center gap-2">
                            🎯 WHALE INTELLIGENCE REPORT
                          </h4>
                          
                          {/* Key Metrics Grid */}
                          <div className="grid grid-cols-3 gap-3 mb-4">
                            <div className="text-center p-3 bg-black/40 rounded-lg border border-white/10">
                              <div className="text-xl font-bold text-white">{message.analysis.patterns.totalTransactions}</div>
                              <div className="text-xs text-white/60">Total Transactions</div>
                            </div>
                            <div className="text-center p-3 bg-black/40 rounded-lg border border-white/10">
                              <div className="text-xl font-bold text-orange-400">{message.analysis.patterns.largeTransactions?.length || 0}</div>
                              <div className="text-xs text-white/60">Major Moves</div>
                            </div>
                            <div className="text-center p-3 bg-black/40 rounded-lg border border-white/10">
                              <div className="text-xl font-bold text-green-400">{message.analysis.patterns.gasSpending}</div>
                              <div className="text-xs text-white/60">ETH Gas Spent</div>
                            </div>
                </div>

                          {/* Smart Insights */}
                          {message.analysis.roleSpecificSummary?.insights && (
                            <div className="space-y-2">
                              <h5 className="text-sm font-semibold text-blue-400 mb-2">💡 Professional Analysis:</h5>
                              {message.analysis.roleSpecificSummary.insights.map((insight: string, index: number) => (
                                <div key={index} className="flex items-start gap-2 text-sm">
                                  <span className="text-blue-400 mt-0.5">•</span>
                                  <span className="text-white/90">{insight}</span>
                </div>
                  ))}
                </div>
                          )}

                          {/* Trading Signals */}
                          {message.analysis.roleSpecificSummary?.signals && (
                            <div className="mt-3 space-y-2">
                              <h5 className="text-sm font-semibold text-yellow-400 mb-2">⚡ Trading Signals:</h5>
                              {message.analysis.roleSpecificSummary.signals.map((signal: string, index: number) => (
                                <div key={index} className="px-3 py-2 bg-yellow-500/20 rounded-lg text-sm text-white border border-yellow-500/30">
                                  {signal}
                                </div>
                              ))}
              </div>
            )}

                          {/* Recommendations */}
                          {message.analysis.roleSpecificSummary?.recommendations && (
                            <div className="mt-3 space-y-2">
                              <h5 className="text-sm font-semibold text-green-400 mb-2">🎯 Action Items:</h5>
                              {message.analysis.roleSpecificSummary.recommendations.map((rec: string, index: number) => (
                                <div key={index} className="px-3 py-2 bg-green-500/20 rounded-lg text-sm text-white border border-green-500/30">
                                  {rec}
                                </div>
                              ))}
                            </div>
                          )}
                </div>
                      )}
                    </div>
                  )}

                  {/* Suggestions */}
                  {message.suggestions && message.suggestions.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {message.suggestions.map((suggestion, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="px-3 py-1 bg-white/10 border border-white/20 rounded-lg text-xs hover:bg-white/20 transition-colors"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {message.type === 'user' && (
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gray-600 to-gray-800 text-white flex items-center justify-center flex-shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                )}
                </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        {currentChatId !== 'whale-tracker' && currentChatId !== 'alpha-analyzer' ? (
          <div className="border-t border-white/10 p-6 bg-black/30 backdrop-blur">
            <div className="max-w-4xl mx-auto">
              <form onSubmit={(e) => { e.preventDefault(); sendMessage(inputMessage); }} className="flex gap-4">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask Aikiko about whale movements, market trends, or paste a wallet address..."
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:border-orange-500"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputMessage.trim()}
                  className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg hover:from-orange-600 hover:to-red-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </button>
              </form>
              
              <p className="mt-3 text-xs text-white/40 text-center">
                Aikiko can make mistakes. Always verify important information and do your own research.
              </p>
            </div>
          </div>
        ) : (
          // Agent Feed Status Bar
          <div className="border-t border-white/10 p-4 bg-black/30 backdrop-blur">
            <div className="max-w-4xl mx-auto text-center">
              <div className="flex items-center justify-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-sm text-white/70">Live Feed Active</span>
                </div>
                <div className="text-xs text-white/50">
                  {currentChatId === 'whale-tracker' ? `Auto-updates every ${Math.floor(whaleSettings.updateInterval/60)} minutes` : `Auto-reports every ${Math.floor(alphaSettings.updateInterval/60)} minutes`}
                </div>
                <button
                  onClick={() => currentChatId === 'whale-tracker' ? addMockWhaleAlert() : addMockAlphaReport()}
                  className="px-3 py-1 rounded-lg bg-white/10 border border-white/20 text-xs hover:bg-white/20 transition-colors"
                >
                  Force Update
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right Panel - Agent Controls */}
      {showRightPanel && (
        <div className="w-80 bg-black/50 border-l border-white/10 flex flex-col">
          {/* Panel Header */}
          <div className="flex items-center justify-between px-4 h-16 border-b border-white/10">
            <span className="text-lg font-semibold">Agent Control</span>
            <button 
              onClick={() => setShowRightPanel(false)}
              className="p-2 hover:bg-white/10 rounded-md"
            >
              <X className="w-4 h-4" />
          </button>
        </div>

          {/* Agent Feeds */}
          <div className="p-4 border-b border-white/10">
            <div className="text-xs uppercase tracking-wide text-white/50 mb-3">Live Agent Feeds</div>
            <div className="space-y-3">
              <button
                onClick={() => setCurrentChatId('whale-tracker')}
                className={`w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors relative ${
                  currentChatId === 'whale-tracker'
                    ? 'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg' 
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    🐋 <span className="font-semibold">Whale Tracker</span>
                  </span>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <div className="text-xs mt-1 opacity-80">
                  Tracking ${whaleSettings.minTransactionAmount.toLocaleString()}+ moves
                </div>
              </button>

              <button
                onClick={() => setCurrentChatId('alpha-analyzer')}
                className={`w-full px-4 py-3 rounded-lg text-sm font-medium transition-colors relative ${
                  currentChatId === 'alpha-analyzer'
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg' 
                    : 'text-white/70 hover:text-white hover:bg-white/10 border border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2">
                    📊 <span className="font-semibold">Alpha Analyzer</span>
                  </span>
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
                <div className="text-xs mt-1 opacity-80">
                  {alphaSettings.analysisDepth.toUpperCase()} • {alphaSettings.focusAssets.length} assets
                </div>
              </button>
            </div>
          </div>

          {/* Whale Tracker Settings */}
          {currentChatId === 'whale-tracker' && (
            <div className="p-4 border-b border-white/10">
              <div className="text-xs uppercase tracking-wide text-white/50 mb-3">🐋 Whale Settings</div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-white/70 mb-2 block">Minimum Transaction Amount</label>
                  <select 
                    value={whaleSettings.minTransactionAmount}
                    onChange={(e) => setWhaleSettings({...whaleSettings, minTransactionAmount: parseInt(e.target.value)})}
                    className="w-full bg-black/30 border border-white/20 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value={50000}>$50K+</option>
                    <option value={100000}>$100K+</option>
                    <option value={500000}>$500K+</option>
                    <option value={1000000}>$1M+</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-white/70 mb-2 block">Wallet Type Focus</label>
                  <select 
                    value={whaleSettings.walletType}
                    onChange={(e) => setWhaleSettings({...whaleSettings, walletType: e.target.value})}
                    className="w-full bg-black/30 border border-white/20 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="institutional">🏛️ Institutional Only</option>
                    <option value="retail">🏄 Retail Whales</option>
                    <option value="all">🌐 All Whale Types</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-white/70 mb-2 block">Tracking Wallets: {whaleSettings.trackingWallets}</label>
                  <input 
                    type="range"
                    min="10"
                    max="100"
                    value={whaleSettings.trackingWallets}
                    onChange={(e) => setWhaleSettings({...whaleSettings, trackingWallets: parseInt(e.target.value)})}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-white/50 mt-1">
                    <span>10</span>
                    <span>100</span>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-white/70 mb-2 block">Update Interval</label>
                  <select 
                    value={whaleSettings.updateInterval}
                    onChange={(e) => setWhaleSettings({...whaleSettings, updateInterval: parseInt(e.target.value)})}
                    className="w-full bg-black/30 border border-white/20 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value={60}>1 minute</option>
                    <option value={150}>2.5 minutes</option>
                    <option value={300}>5 minutes</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Alpha Analyzer Settings */}
          {currentChatId === 'alpha-analyzer' && (
            <div className="p-4 border-b border-white/10">
              <div className="text-xs uppercase tracking-wide text-white/50 mb-3">📊 Alpha Settings</div>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-white/70 mb-2 block">Analysis Depth</label>
                  <select 
                    value={alphaSettings.analysisDepth}
                    onChange={(e) => setAlphaSettings({...alphaSettings, analysisDepth: e.target.value})}
                    className="w-full bg-black/30 border border-white/20 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="basic">📊 Basic Analysis</option>
                    <option value="professional">🎯 Professional</option>
                    <option value="expert">🔥 Expert Level</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-white/70 mb-2 block">Risk Tolerance</label>
                  <select 
                    value={alphaSettings.riskTolerance}
                    onChange={(e) => setAlphaSettings({...alphaSettings, riskTolerance: e.target.value})}
                    className="w-full bg-black/30 border border-white/20 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value="low">🟢 Conservative</option>
                    <option value="medium">🟡 Balanced</option>
                    <option value="high">🔴 Aggressive</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-white/70 mb-2 block">Focus Assets</label>
            <div className="grid grid-cols-2 gap-2">
                    {['BTC', 'ETH', 'SOL', 'ADA', 'AVAX', 'DOT'].map(asset => (
                      <button
                        key={asset}
                        onClick={() => {
                          if (alphaSettings.focusAssets.includes(asset)) {
                            setAlphaSettings({
                              ...alphaSettings, 
                              focusAssets: alphaSettings.focusAssets.filter(a => a !== asset)
                            });
                          } else {
                            setAlphaSettings({
                              ...alphaSettings, 
                              focusAssets: [...alphaSettings.focusAssets, asset]
                            });
                          }
                        }}
                        className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                          alphaSettings.focusAssets.includes(asset)
                            ? 'bg-purple-500/30 text-purple-300 border border-purple-500/50'
                            : 'bg-white/10 text-white/60 border border-white/20 hover:bg-white/20'
                        }`}
                      >
                        {asset}
                </button>
              ))}
            </div>
          </div>

                <div>
                  <label className="text-xs text-white/70 mb-2 block">Update Frequency</label>
                  <select 
                    value={alphaSettings.updateInterval}
                    onChange={(e) => setAlphaSettings({...alphaSettings, updateInterval: parseInt(e.target.value)})}
                    className="w-full bg-black/30 border border-white/20 rounded-lg px-3 py-2 text-sm"
                  >
                    <option value={120}>2 minutes</option>
                    <option value={180}>3 minutes</option>
                    <option value={300}>5 minutes</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Quick Actions */}
          <div className="p-4">
            <div className="text-xs uppercase tracking-wide text-white/50 mb-3">Quick Actions</div>
            <div className="space-y-2">
              <button
                onClick={() => currentChatId === 'whale-tracker' ? addMockWhaleAlert() : addMockAlphaReport()}
                className="w-full px-3 py-2 bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 rounded-lg text-sm hover:from-green-500/30 hover:to-blue-500/30 transition-colors"
              >
                ⚡ Force Update Now
              </button>
              <button
                onClick={() => {
                  if (currentChatId === 'whale-tracker') {
                    setWhaleSettings({
                      minTransactionAmount: 100000,
                      trackingWallets: 50,
                      updateInterval: 150,
                      walletType: 'institutional'
                    });
                  } else {
                    setAlphaSettings({
                      analysisDepth: 'professional',
                      riskTolerance: 'medium',
                      updateInterval: 180,
                      focusAssets: ['BTC', 'ETH', 'SOL', 'ADA']
                    });
                  }
                }}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-sm hover:bg-white/20 transition-colors"
              >
                🔄 Reset Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Right Panel Toggle (when hidden) */}
      {!showRightPanel && (
        <button
          onClick={() => setShowRightPanel(true)}
          className="fixed right-4 top-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-l-lg shadow-lg hover:shadow-xl transition-all z-10"
        >
          <span className="text-sm font-medium">🎛️</span>
        </button>
      )}
    </div>
  )
}