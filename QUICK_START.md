# Quick Start Guide 🚀

Get the Iron Lady AI Assistant up and running in 5 minutes!

## Prerequisites
- Node.js (v14+) installed
- npm or yarn

## Installation Steps

### 1. Install Dependencies
```bash
npm run install-all
```

### 2. (Optional) Set Up OpenAI API Key
```bash
cd server
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY (optional - works without it!)
```

### 3. Start the Application
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend app on http://localhost:3000

## First Use

1. Open http://localhost:3000 in your browser
2. Start chatting! Try these questions:
   - "What programs do you offer?"
   - "I'm a beginner, what do you recommend?"
   - "How much does it cost?"
   - "What are your class schedules?"

## Troubleshooting

**Port already in use?**
- Change PORT in server/.env
- Or kill the process using the port

**Dependencies not installing?**
- Make sure Node.js is up to date
- Try deleting node_modules and package-lock.json, then reinstall

**API not connecting?**
- Check that server is running on port 5000
- Check browser console for errors
- Verify CORS is enabled (it should be by default)

## Need Help?

Check the full README.md for detailed documentation!
