# 🐋 Aikiko MVP - Whale Wallet Analyzer & News Analyst

A simple yet powerful crypto intelligence agent that analyzes whale wallet movements and provides market news insights with role-based summaries for traders, investors, and analysts.

## ✨ Features

### 🐋 Whale Wallet Analyzer
- **Transaction Analysis**: Fetch and analyze recent on-chain transactions
- **Pattern Detection**: Identify large movements, repeated behaviors, token accumulation
- **Role-based Insights**: Tailored summaries for traders, investors, and analysts
- **Gas Efficiency Analysis**: Track spending patterns and transaction costs

### 📰 News Analyst
- **Market News Digest**: Fetch and filter high-relevance crypto news
- **Investment Signals**: Extract bullish/bearish sentiment from news
- **Key Themes**: Identify trending topics and market narratives
- **Risk Assessment**: Highlight potential market risks and opportunities

### 🤖 AI Orchestrator
- **Smart Routing**: Automatically route queries to the right agent
- **Combined Analysis**: Merge whale data with market news for comprehensive insights
- **Conversational Interface**: Natural language interaction with context awareness

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm/pnpm
- Git

### 1. Clone & Install

```bash
git clone <your-repo>
cd Product

# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies  
cd ../backend
npm install
```

### 2. Environment Setup

Create `backend/.env`:
```bash
# Optional: Add your API keys for enhanced functionality
OPENAI_API_KEY=your_openai_api_key_here
ETHERSCAN_API_KEY=your_etherscan_api_key_here
NEWS_API_KEY=your_news_api_key_here

# Server Configuration
PORT=3001
NODE_ENV=development
```

### 3. Start the Application

```bash
# Terminal 1: Start Backend
cd backend
npm run dev

# Terminal 2: Start Frontend  
cd frontend
npm run dev
```

### 4. Access Aikiko
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001
- **Aikiko Chat**: http://localhost:3000/aikiko

## 💬 How to Use

### Whale Analysis
Paste any Ethereum wallet address:
```
Analyze wallet: 0xd8da6bf26964af9d7eed9e03e53415d37aa96045
```

### Market News
Ask for news and sentiment:
```
Show me latest crypto news
What's the market sentiment?
Find whale alerts
```

### Role Selection
Switch between roles for tailored insights:
- **Trader**: Quick profit signals, entry/exit hints
- **Investor**: Long-term patterns, risk assessment  
- **Analyst**: Macro observations, behavioral clustering

## 🏗️ Architecture

### Backend Services
- **WhaleAnalyzer** (`/api/whale-analyzer`): On-chain transaction analysis
- **NewsAnalyst** (`/api/news-analyst`): Market news aggregation and analysis
- **Orchestrator** (`/api/orchestrator`): Smart routing and response coordination

### Frontend
- **Modern React/Next.js** with TypeScript
- **Tailwind CSS** for beautiful, responsive UI
- **Real-time Chat Interface** with message history
- **Role-based UI** adapting to user preferences

### API Endpoints

#### Whale Analysis
```bash
POST /api/orchestrator/chat
{
  "message": "Analyze wallet 0x742d35cc6670c0532925a3b8d11e8f7c8a8e8c4b",
  "userRole": "trader"
}
```

#### News Analysis  
```bash
POST /api/orchestrator/chat
{
  "message": "Show me latest crypto news",
  "userRole": "investor"
}
```

## 🔧 Configuration

### API Keys (Optional)
The system works with mock data by default, but you can add real API keys for enhanced functionality:

- **Etherscan API**: For real blockchain data
- **News API**: For live market news
- **OpenAI API**: For enhanced text analysis (future feature)

### Customization
- **Add new agents**: Extend `backend/src/services/`
- **Modify UI themes**: Update `frontend/app/globals.css`
- **Add new routes**: Extend `backend/src/routes/orchestrator.js`

## 🎯 MVP Scope

This is a focused MVP with:
- ✅ **Simple chat interface** for wallet addresses and news queries
- ✅ **Two core agents** (Whale Analyzer + News Analyst)  
- ✅ **Role-based summaries** (Trader/Investor/Analyst)
- ✅ **Mock data fallbacks** for demo purposes
- ✅ **Beautiful, responsive UI** with Tailwind CSS

## 🚧 Future Enhancements

- [ ] Real-time WebSocket updates
- [ ] Advanced pattern recognition with ML
- [ ] Portfolio tracking integration
- [ ] Multi-chain support (Solana, Polygon, etc.)
- [ ] Custom alert system
- [ ] Historical analysis and backtesting

## 🛠️ Development

### File Structure
```
backend/
├── src/
│   ├── services/          # Core AI agents
│   ├── routes/            # API endpoints  
│   └── server.js          # Express server
└── package.json

frontend/
├── app/
│   ├── aikiko/            # Main chat interface
│   └── page.tsx           # Landing page
├── components/            # Reusable UI components
└── package.json
```

### Adding New Agents
1. Create service in `backend/src/services/`
2. Add route in `backend/src/routes/`
3. Update orchestrator logic
4. Add UI components as needed

## 📄 License

MIT License - feel free to use and modify!

---

**Built with ❤️ for the crypto community**

*Aikiko can make mistakes. Always verify important information and do your own research.*
