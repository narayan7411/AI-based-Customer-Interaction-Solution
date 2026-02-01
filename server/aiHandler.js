const OpenAI = require('openai');
const { getKnowledgeBaseContext, detectIntent } = require('./knowledgeBase');
const { getProgramRecommendations } = require('./recommendationEngine');

// Initialize OpenAI client (will work with or without API key)
const openai = process.env.OPENAI_API_KEY 
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

/**
 * Handle incoming messages with AI processing
 */
async function handleMessage(message, history, context = {}) {
  // Detect user intent
  const intent = detectIntent(message);
  
  // Get relevant knowledge base context
  const kbContext = getKnowledgeBaseContext(message, intent);
  
  // Build system prompt
  const systemPrompt = buildSystemPrompt(kbContext, context);
  
  // Prepare messages for AI
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.slice(-10) // Last 10 messages for context
  ];

  let aiResponse = '';
  let recommendations = null;
  let quickActions = [];

  // Try to use OpenAI if available, otherwise use rule-based responses
  if (openai) {
    try {
      const completion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: messages,
        temperature: 0.7,
        max_tokens: 500,
      });
      
      aiResponse = completion.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI API error:', error.message);
      // Fallback to rule-based
      aiResponse = generateRuleBasedResponse(message, intent, kbContext);
    }
  } else {
    // Use rule-based intelligent responses
    aiResponse = generateRuleBasedResponse(message, intent, kbContext);
  }

  // Generate recommendations if relevant
  if (intent.type === 'program_inquiry' || intent.type === 'recommendation') {
    const userGoals = extractGoals(message);
    recommendations = getProgramRecommendations(
      userGoals,
      context.fitnessLevel || 'beginner',
      context.preferences || {}
    );
  }

  // Generate quick actions based on intent
  quickActions = generateQuickActions(intent, context);

  return {
    message: aiResponse,
    recommendations,
    quickActions,
    metadata: {
      intent: intent.type,
      confidence: intent.confidence
    }
  };
}

/**
 * Build system prompt for AI
 */
function buildSystemPrompt(kbContext, context) {
  return `You are a friendly and knowledgeable AI assistant for Iron Lady, a fitness and wellness company focused on empowering women through strength training and holistic wellness programs.

Your role:
- Help users understand Iron Lady's programs, services, and processes
- Provide personalized recommendations based on user goals
- Guide users through their fitness journey
- Answer questions about classes, pricing, schedules, and more
- Be encouraging, supportive, and professional

Key Information about Iron Lady:
${kbContext}

Guidelines:
- Always be positive and encouraging
- Use clear, conversational language
- Ask follow-up questions to better understand user needs
- Provide specific, actionable information
- If you don't know something, acknowledge it and offer to help find the answer

Current context: ${JSON.stringify(context)}

Respond naturally and helpfully to the user's questions.`;
}

/**
 * Generate rule-based intelligent responses when AI API is not available
 */
function generateRuleBasedResponse(message, intent, kbContext) {
  const lowerMessage = message.toLowerCase();
  
  // Greetings
  if (intent.type === 'greeting') {
    return "Hello! I'm your Iron Lady AI assistant. I'm here to help you learn about our programs, get personalized recommendations, and guide you on your fitness journey. What would you like to know today?";
  }
  
  // Program inquiries
  if (intent.type === 'program_inquiry') {
    if (lowerMessage.includes('beginner') || lowerMessage.includes('starting') || lowerMessage.includes('new')) {
      return "Great question! For beginners, I'd recommend our 'Foundation Strength' program. It's designed to build confidence and proper form while gradually increasing strength. We also offer 'Yoga & Mobility' which is perfect for those new to fitness. Would you like to know more about either of these?";
    }
    if (lowerMessage.includes('advanced') || lowerMessage.includes('experienced')) {
      return "For experienced fitness enthusiasts, we have our 'Elite Performance' program which includes advanced strength training, powerlifting techniques, and competition prep. We also offer 'Athletic Conditioning' for those looking to take their performance to the next level. What specific goals are you working towards?";
    }
    return kbContext || "We offer a variety of programs including Foundation Strength, Power Training, Yoga & Mobility, Nutrition Coaching, and Elite Performance. Each program is designed to meet different fitness goals and experience levels. What are you hoping to achieve?";
  }
  
  // Pricing
  if (intent.type === 'pricing') {
    return "Our pricing varies based on the program and membership type. We offer single classes, class packages, monthly memberships, and annual memberships. Single classes start at $25, monthly memberships start at $99/month, and we have special rates for students and seniors. Would you like me to help you find the best option for your needs?";
  }
  
  // Schedule
  if (intent.type === 'schedule') {
    return "We have classes throughout the week! Morning classes typically run from 6:00 AM to 10:00 AM, afternoon classes from 12:00 PM to 3:00 PM, and evening classes from 5:00 PM to 8:00 PM. We're open Monday through Saturday, with special workshops on Sundays. Would you like to see our full schedule or find classes for a specific day?";
  }
  
  // Location/Facility
  if (intent.type === 'location') {
    return "Our main facility is located in the heart of the city with state-of-the-art equipment, dedicated spaces for different training styles, and a welcoming community atmosphere. We also offer online classes and virtual coaching options. Are you interested in in-person or virtual options?";
  }
  
  // Nutrition
  if (lowerMessage.includes('nutrition') || lowerMessage.includes('diet') || lowerMessage.includes('meal')) {
    return "We offer comprehensive nutrition coaching as part of our holistic approach to wellness. Our nutrition programs include meal planning, macro tracking guidance, and one-on-one consultations with certified nutritionists. Nutrition is included in our Elite Performance program, or can be purchased as a standalone service. Would you like more details?";
  }
  
  // Default response
  return "I'd be happy to help! " + (kbContext || "Could you tell me a bit more about what you're looking for? I can help with program information, scheduling, pricing, or personalized recommendations based on your goals.");
}

/**
 * Extract user goals from message
 */
function extractGoals(message) {
  const lowerMessage = message.toLowerCase();
  const goals = [];
  
  if (lowerMessage.includes('weight loss') || lowerMessage.includes('lose weight')) goals.push('weight_loss');
  if (lowerMessage.includes('muscle') || lowerMessage.includes('strength') || lowerMessage.includes('build')) goals.push('muscle_gain');
  if (lowerMessage.includes('flexibility') || lowerMessage.includes('mobility') || lowerMessage.includes('yoga')) goals.push('flexibility');
  if (lowerMessage.includes('endurance') || lowerMessage.includes('cardio') || lowerMessage.includes('stamina')) goals.push('endurance');
  if (lowerMessage.includes('power') || lowerMessage.includes('athletic')) goals.push('athletic_performance');
  if (lowerMessage.includes('wellness') || lowerMessage.includes('balance') || lowerMessage.includes('holistic')) goals.push('overall_wellness');
  
  return goals.length > 0 ? goals : ['overall_wellness'];
}

/**
 * Generate quick action buttons based on intent
 */
function generateQuickActions(intent, context) {
  const actions = [];
  
  if (intent.type === 'greeting') {
    actions.push('View Programs', 'Get Recommendations', 'See Schedule');
  } else if (intent.type === 'program_inquiry') {
    actions.push('Get Personalized Recommendations', 'View Pricing', 'Book a Class');
  } else if (intent.type === 'pricing') {
    actions.push('View Membership Options', 'Book a Trial Class', 'Contact Us');
  } else {
    actions.push('Learn More', 'Get Started', 'Contact Support');
  }
  
  return actions;
}

module.exports = { handleMessage };
