const express = require('express');
const cors = require('cors');
require('dotenv').config();

const whaleAnalyzerRouter = require('./routes/whale-analyzer');
const newsAnalystRouter = require('./routes/news-analyst');
const orchestratorRouter = require('./routes/orchestrator');
const whaleDiscoveryRouter = require('./routes/whale-discovery');
const tokenMetricsRouter = require('./routes/tokenmetrics');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json());

// Routes
app.use('/api/whale-analyzer', whaleAnalyzerRouter);
app.use('/api/news-analyst', newsAnalystRouter);
app.use('/api/orchestrator', orchestratorRouter);
app.use('/api/whale-discovery', whaleDiscoveryRouter);
app.use('/api/tokenmetrics', tokenMetricsRouter);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Aikiko Backend running on port ${PORT}`);
  console.log(`📊 Whale Analyzer ready at http://localhost:${PORT}/api/whale-analyzer`);
  console.log(`📰 News Analyst ready at http://localhost:${PORT}/api/news-analyst`);
});

module.exports = app;
