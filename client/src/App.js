import React, { useState, useEffect, useRef } from 'react';
import './App.css';
import ChatInterface from './components/ChatInterface';
import Header from './components/Header';

function App() {
  const [userId] = useState(() => `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`);

  return (
    <div className="App">
      <Header />
      <div className="app-container">
        <ChatInterface userId={userId} />
      </div>
    </div>
  );
}

export default App;
