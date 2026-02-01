import React, { useState, useEffect, useRef } from 'react';
import './ChatInterface.css';
import MessageList from './MessageList';
import InputArea from './InputArea';
import Recommendations from './Recommendations';
import { sendMessage, resetConversation } from '../services/api';

const ChatInterface = ({ userId }) => {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [quickActions, setQuickActions] = useState([]);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Welcome message
    const welcomeMessage = {
      role: 'assistant',
      content: "Hello! I'm your Iron Lady AI assistant. I'm here to help you learn about our programs, get personalized recommendations, and guide you on your fitness journey. What would you like to know today?",
      timestamp: new Date()
    };
    setMessages([welcomeMessage]);
    setQuickActions(['View Programs', 'Get Recommendations', 'See Schedule']);
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (message) => {
    if (!message.trim() || isLoading) return;

    const userMessage = {
      role: 'user',
      content: message,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);
    setRecommendations(null);

    try {
      const response = await sendMessage(message, userId);
      
      const assistantMessage = {
        role: 'assistant',
        content: response.message,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, assistantMessage]);
      
      if (response.recommendations && response.recommendations.length > 0) {
        setRecommendations(response.recommendations);
      }
      
      if (response.quickActions && response.quickActions.length > 0) {
        setQuickActions(response.quickActions);
      }
    } catch (error) {
      const errorMessage = {
        role: 'assistant',
        content: "I apologize, but I encountered an error. Please try again or contact support if the issue persists.",
        timestamp: new Date(),
        isError: true
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (action) => {
    let message = '';
    switch (action) {
      case 'View Programs':
        message = 'What programs do you offer?';
        break;
      case 'Get Recommendations':
        message = 'Can you recommend a program for me?';
        break;
      case 'See Schedule':
        message = 'What are your class schedules?';
        break;
      case 'View Pricing':
        message = 'How much do your programs cost?';
        break;
      case 'Book a Class':
        message = 'How can I book a class?';
        break;
      case 'Contact Us':
        message = 'How can I contact you?';
        break;
      default:
        message = action;
    }
    handleSendMessage(message);
  };

  const handleReset = async () => {
    try {
      await resetConversation(userId);
      setMessages([]);
      setRecommendations(null);
      const welcomeMessage = {
        role: 'assistant',
        content: "Hello! I'm your Iron Lady AI assistant. I'm here to help you learn about our programs, get personalized recommendations, and guide you on your fitness journey. What would you like to know today?",
        timestamp: new Date()
      };
      setMessages([welcomeMessage]);
      setQuickActions(['View Programs', 'Get Recommendations', 'See Schedule']);
    } catch (error) {
      console.error('Error resetting conversation:', error);
    }
  };

  return (
    <div className="chat-interface">
      <div className="chat-container">
        <div className="chat-header">
          <h2>Chat with Iron Lady AI</h2>
          <button className="reset-button" onClick={handleReset} title="Start New Conversation">
            🔄 New Chat
          </button>
        </div>
        
        <MessageList 
          messages={messages} 
          isLoading={isLoading}
          messagesEndRef={messagesEndRef}
        />
        
        {recommendations && recommendations.length > 0 && (
          <Recommendations recommendations={recommendations} />
        )}
        
        {quickActions.length > 0 && (
          <div className="quick-actions">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className="quick-action-button"
                onClick={() => handleQuickAction(action)}
              >
                {action}
              </button>
            ))}
          </div>
        )}
        
        <InputArea 
          onSendMessage={handleSendMessage} 
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default ChatInterface;
