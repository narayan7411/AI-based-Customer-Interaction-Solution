# Iron Lady AI Assistant 🤖💪

An AI-powered customer interaction solution designed to help users understand Iron Lady's programs, services, and processes while providing personalized recommendations and improving customer engagement.

## 🎯 Problem Statement

**Challenge**: Iron Lady customers and learners often struggle with:
- Understanding which programs best fit their goals and fitness level
- Getting quick answers about services, pricing, and schedules
- Navigating the onboarding process
- Finding personalized recommendations without extensive research

**Solution**: An intelligent AI chatbot assistant that:
- Provides instant, accurate information about all programs and services
- Offers personalized program recommendations based on user goals
- Guides users through their fitness journey with contextual support
- Improves customer experience through 24/7 availability and instant responses

## ✨ Features

### 🤖 Intelligent Chat Interface
- Natural language conversation with AI-powered responses
- Context-aware conversations that remember user history
- Beautiful, modern UI with smooth animations
- Mobile-responsive design

### 🎯 Personalized Recommendations
- AI-driven program matching based on:
  - User fitness goals (weight loss, muscle gain, flexibility, etc.)
  - Fitness level (beginner, intermediate, advanced)
  - Personal preferences (online/offline, group/individual)
- Match scoring with detailed explanations
- Visual recommendation cards with program details

### 📚 Comprehensive Knowledge Base
- Information about all Iron Lady programs:
  - Foundation Strength (beginner-friendly)
  - Power Training (advanced strength)
  - Yoga & Mobility (flexibility and recovery)
  - Elite Performance (comprehensive program)
  - Nutrition Coaching (standalone or add-on)
- Service details (personal training, group classes, online coaching, workshops)
- FAQ handling for common questions

### 🚀 Quick Actions
- Context-aware action buttons
- One-click access to common tasks
- Streamlined user experience

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **CSS3** - Custom styling with gradients and animations
- **Axios** - HTTP client for API communication

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **OpenAI API** (optional) - For advanced AI capabilities
- **Rule-based AI** - Intelligent fallback system

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- (Optional) OpenAI API key for enhanced AI features

### Step 1: Clone the Repository
```bash
git clone <your-repo-url>
cd "AI-based Customer Interaction Solution"
```

### Step 2: Install Dependencies
```bash
# Install all dependencies (root, server, and client)
npm run install-all
```

Or install manually:
```bash
npm install
cd server && npm install
cd ../client && npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file in the `server` directory:
```bash
cd server
cp .env.example .env
```

Edit `.env` and add your OpenAI API key (optional):
```
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
```

**Note**: The system works perfectly without an OpenAI API key using intelligent rule-based responses. The API key is only needed for enhanced GPT-powered conversations.

### Step 4: Run the Application

**Development Mode** (runs both server and client):
```bash
npm run dev
```

Or run separately:

**Terminal 1 - Backend Server:**
```bash
npm run server
# or
cd server && npm start
```

**Terminal 2 - Frontend Client:**
```bash
npm run client
# or
cd client && npm start
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## 🎬 Demo Video Guide

### What to Show in Your Demo Video (2-3 minutes)

1. **Problem Identification** (30 seconds)
   - Explain the challenges customers face
   - Show why an AI assistant is valuable

2. **Solution Overview** (1 minute)
   - Demonstrate the chat interface
   - Show how users can ask questions naturally
   - Display program recommendations
   - Show quick actions and user flow

3. **AI Capabilities** (1 minute)
   - Show natural language understanding
   - Demonstrate personalized recommendations
   - Show context awareness (conversation history)
   - Explain how AI is used (intent detection, knowledge base matching, recommendation engine)

### Sample Demo Script

1. **Opening**: "I've built an AI-powered customer interaction solution for Iron Lady that addresses the challenge of helping customers find the right programs and get instant answers to their questions."

2. **Problem**: "Customers often struggle to understand which programs fit their goals, get quick answers about services, and navigate the onboarding process."

3. **Solution Demo**:
   - Open the chat interface
   - Ask: "What programs do you offer?"
   - Ask: "I'm a beginner looking to build strength"
   - Show the personalized recommendations appearing
   - Ask follow-up questions to show context awareness

4. **AI Explanation**: "The system uses AI in multiple ways:
   - Intent detection to understand what users are asking
   - Knowledge base matching to provide accurate information
   - Recommendation engine that scores programs based on user goals
   - Natural language processing for conversational responses"

## 📁 Project Structure

```
AI-based Customer Interaction Solution/
├── client/                 # React frontend application
│   ├── public/
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── ChatInterface.js
│   │   │   ├── MessageList.js
│   │   │   ├── Message.js
│   │   │   ├── InputArea.js
│   │   │   ├── Recommendations.js
│   │   │   └── Header.js
│   │   ├── services/      # API service layer
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
├── server/                # Node.js backend
│   ├── index.js          # Express server
│   ├── aiHandler.js      # AI message processing
│   ├── knowledgeBase.js  # Program/service knowledge
│   ├── recommendationEngine.js  # Recommendation logic
│   ├── .env.example
│   └── package.json
├── .gitignore
├── package.json          # Root package.json
└── README.md
```

## 🔧 API Endpoints

### `POST /api/chat`
Send a message to the AI assistant.

**Request:**
```json
{
  "message": "What programs do you offer?",
  "userId": "user_123",
  "context": {
    "fitnessLevel": "beginner",
    "preferences": {}
  }
}
```

**Response:**
```json
{
  "message": "We offer several programs...",
  "recommendations": [...],
  "quickActions": ["View Programs", "Get Recommendations"],
  "metadata": {
    "intent": "program_inquiry",
    "confidence": 0.85
  }
}
```

### `POST /api/recommendations`
Get personalized program recommendations.

**Request:**
```json
{
  "goals": ["muscle_gain", "flexibility"],
  "fitnessLevel": "beginner",
  "preferences": {
    "online": false,
    "group": true
  }
}
```

### `POST /api/reset`
Reset conversation history for a user.

### `GET /api/health`
Health check endpoint.

## 🎨 Key Features Explained

### 1. Intent Detection
The system analyzes user messages to understand intent:
- Program inquiries
- Pricing questions
- Schedule requests
- Location/facility questions
- Recommendation requests
- Booking inquiries

### 2. Knowledge Base Matching
A comprehensive knowledge base contains:
- Detailed program information
- Service descriptions
- FAQ answers
- Context-aware responses

### 3. Recommendation Engine
Scores programs based on:
- User goals alignment
- Fitness level matching
- Personal preferences
- Returns top 3 matches with explanations

### 4. Conversation Context
- Maintains conversation history
- Provides context-aware responses
- Remembers user preferences
- Enables natural follow-up conversations

## 🚀 Deployment

### Build for Production

```bash
# Build React app
cd client
npm run build
```

### Environment Variables for Production

Set these in your production environment:
- `PORT` - Server port (default: 5000)
- `OPENAI_API_KEY` - Optional OpenAI API key
- `REACT_APP_API_URL` - API URL for frontend (if different from default)

## 📝 Future Enhancements

- [ ] User authentication and profile management
- [ ] Integration with booking system
- [ ] Multi-language support
- [ ] Voice input/output
- [ ] Analytics dashboard
- [ ] Integration with CRM systems
- [ ] Advanced AI model fine-tuning
- [ ] Mobile app version

## 🤝 Contributing

This is an assignment project, but suggestions and improvements are welcome!

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👤 Author

Built as part of the Iron Lady AI-based Customer Interaction Solution assignment.

---

## 🎯 Assignment Requirements Checklist

✅ **Source code** - Complete GitHub repository with full source code  
✅ **Relevant to Iron Lady** - Solution addresses customer/learner journey  
✅ **Helps users understand** - Programs, services, and processes explained  
✅ **Improves experience** - 24/7 availability, instant responses, personalized recommendations  
✅ **AI-powered** - Intent detection, knowledge base matching, recommendation engine, natural language processing  
✅ **Creative solution** - Interactive chatbot with recommendation system  
✅ **Documentation** - Comprehensive README with setup instructions  

⚠️ **Demo Video Required** - Please create a 2-3 minute demo video showing:
- Problem identification
- How the solution works
- How AI is used in the solution

---

**Note**: Make sure to create and submit your demo video as it's mandatory for evaluation!
