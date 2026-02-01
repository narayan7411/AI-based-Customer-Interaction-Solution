const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();
const { handleMessage } = require('./aiHandler');
const { getProgramRecommendations } = require('./recommendationEngine');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

// Store conversation history (in production, use a database)
const conversations = new Map();

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Iron Lady AI Assistant API is running' });
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message, userId, context } = req.body;
    
    if (!message || !userId) {
      return res.status(400).json({ error: 'Message and userId are required' });
    }

    // Get or create conversation history
    if (!conversations.has(userId)) {
      conversations.set(userId, []);
    }
    const history = conversations.get(userId);

    // Add user message to history
    history.push({ role: 'user', content: message });

    // Process message with AI
    const response = await handleMessage(message, history, context);

    // Add assistant response to history
    history.push({ role: 'assistant', content: response.message });

    // Keep history manageable (last 20 messages)
    if (history.length > 20) {
      conversations.set(userId, history.slice(-20));
    }

    res.json({
      message: response.message,
      recommendations: response.recommendations,
      quickActions: response.quickActions,
      metadata: response.metadata
    });
  } catch (error) {
    console.error('Error processing chat:', error);
    res.status(500).json({ 
      error: 'Failed to process message',
      message: 'I apologize, but I encountered an error. Please try again.'
    });
  }
});

// Get program recommendations
app.post('/api/recommendations', async (req, res) => {
  try {
    const { goals, fitnessLevel, preferences } = req.body;
    const recommendations = getProgramRecommendations(goals, fitnessLevel, preferences);
    res.json({ recommendations });
  } catch (error) {
    console.error('Error getting recommendations:', error);
    res.status(500).json({ error: 'Failed to get recommendations' });
  }
});

// Reset conversation
app.post('/api/reset', (req, res) => {
  const { userId } = req.body;
  if (userId && conversations.has(userId)) {
    conversations.delete(userId);
  }
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`🚀 Iron Lady AI Assistant server running on port ${PORT}`);
  console.log(`📝 Make sure to set OPENAI_API_KEY in .env file for full AI capabilities`);
});
