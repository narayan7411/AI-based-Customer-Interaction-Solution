/**
 * Knowledge Base for Iron Lady Programs and Services
 */

const programs = {
  foundation_strength: {
    name: "Foundation Strength",
    description: "Perfect for beginners, this program focuses on building proper form, confidence, and foundational strength. Gradual progression with emphasis on safety and technique.",
    duration: "8-12 weeks",
    frequency: "3-4 sessions per week",
    goals: ["muscle_gain", "overall_wellness", "confidence"],
    level: "beginner",
    features: ["Personalized form checks", "Progressive overload", "Community support", "Nutrition basics"]
  },
  power_training: {
    name: "Power Training",
    description: "Advanced strength training focusing on powerlifting movements, explosive strength, and athletic performance. For those ready to push their limits.",
    duration: "12-16 weeks",
    frequency: "4-5 sessions per week",
    goals: ["muscle_gain", "athletic_performance", "strength"],
    level: "intermediate-advanced",
    features: ["1RM testing", "Competition prep", "Advanced programming", "Recovery protocols"]
  },
  yoga_mobility: {
    name: "Yoga & Mobility",
    description: "Holistic approach combining yoga, stretching, and mobility work to improve flexibility, reduce injury risk, and enhance recovery.",
    duration: "Ongoing",
    frequency: "2-3 sessions per week",
    goals: ["flexibility", "recovery", "overall_wellness"],
    level: "all-levels",
    features: ["Flexibility assessments", "Injury prevention", "Stress reduction", "Mind-body connection"]
  },
  elite_performance: {
    name: "Elite Performance",
    description: "Comprehensive program combining strength training, conditioning, nutrition coaching, and performance optimization. Our most complete offering.",
    duration: "16+ weeks",
    frequency: "5-6 sessions per week",
    goals: ["athletic_performance", "muscle_gain", "overall_wellness"],
    level: "advanced",
    features: ["1-on-1 coaching", "Custom nutrition plans", "Performance tracking", "Competition support"]
  },
  nutrition_coaching: {
    name: "Nutrition Coaching",
    description: "Standalone or add-on nutrition service with meal planning, macro tracking, and personalized guidance from certified nutritionists.",
    duration: "Ongoing",
    frequency: "Weekly check-ins",
    goals: ["weight_loss", "muscle_gain", "overall_wellness"],
    level: "all-levels",
    features: ["Meal plans", "Macro calculations", "1-on-1 consultations", "Progress tracking"]
  }
};

const services = {
  personal_training: "One-on-one training sessions tailored to your specific goals and needs.",
  group_classes: "Small group classes (max 8 people) for motivation and community support.",
  online_coaching: "Virtual training and coaching for those who prefer to work out at home.",
  workshops: "Monthly workshops on topics like nutrition, recovery, and advanced techniques.",
  assessments: "Comprehensive fitness assessments to establish baseline and track progress."
};

const faq = {
  "what programs do you offer": Object.keys(programs).map(key => programs[key].name).join(", "),
  "how much does it cost": "Pricing varies by program. Single classes start at $25, monthly memberships from $99/month. We offer packages and discounts for students and annual memberships.",
  "do you offer online classes": "Yes! We offer online coaching, virtual classes, and remote program guidance for those who prefer to train from home.",
  "what should I bring": "Comfortable workout clothes, water bottle, and a positive attitude! We provide all equipment. For your first class, arrive 15 minutes early for orientation.",
  "can beginners join": "Absolutely! Our Foundation Strength program is specifically designed for beginners, and all our programs can be adapted to any fitness level.",
  "do you have nutrition support": "Yes, we offer comprehensive nutrition coaching as a standalone service or as part of our Elite Performance program."
};

/**
 * Detect user intent from message
 */
function detectIntent(message) {
  const lowerMessage = message.toLowerCase();
  
  // Greeting
  if (/^(hi|hello|hey|greetings|good morning|good afternoon|good evening)/.test(lowerMessage)) {
    return { type: 'greeting', confidence: 0.9 };
  }
  
  // Program inquiry
  if (lowerMessage.match(/(program|class|training|workout|course)/)) {
    return { type: 'program_inquiry', confidence: 0.85 };
  }
  
  // Pricing
  if (lowerMessage.match(/(price|cost|pricing|fee|payment|membership|subscription)/)) {
    return { type: 'pricing', confidence: 0.9 };
  }
  
  // Schedule
  if (lowerMessage.match(/(schedule|time|when|hours|open|available|class time)/)) {
    return { type: 'schedule', confidence: 0.85 };
  }
  
  // Location
  if (lowerMessage.match(/(location|address|where|facility|gym|studio)/)) {
    return { type: 'location', confidence: 0.85 };
  }
  
  // Recommendation request
  if (lowerMessage.match(/(recommend|suggest|what should|which|help me choose|best for)/)) {
    return { type: 'recommendation', confidence: 0.8 };
  }
  
  // Booking
  if (lowerMessage.match(/(book|sign up|register|join|enroll|reserve)/)) {
    return { type: 'booking', confidence: 0.85 };
  }
  
  // General inquiry
  return { type: 'general', confidence: 0.5 };
}

/**
 * Get relevant knowledge base context for a message
 */
function getKnowledgeBaseContext(message, intent) {
  const lowerMessage = message.toLowerCase();
  let context = "";
  
  // Add program information
  if (intent.type === 'program_inquiry' || intent.type === 'recommendation') {
    context += "Available Programs:\n";
    Object.values(programs).forEach(program => {
      context += `- ${program.name}: ${program.description} (${program.level} level, ${program.duration})\n`;
    });
  }
  
  // Add specific program details if mentioned
  Object.keys(programs).forEach(key => {
    const program = programs[key];
    if (lowerMessage.includes(program.name.toLowerCase()) || 
        lowerMessage.includes(key.replace('_', ' '))) {
      context += `\n${program.name} Details:\n`;
      context += `Description: ${program.description}\n`;
      context += `Duration: ${program.duration}\n`;
      context += `Frequency: ${program.frequency}\n`;
      context += `Level: ${program.level}\n`;
      context += `Features: ${program.features.join(", ")}\n`;
    }
  });
  
  // Add FAQ answers
  Object.keys(faq).forEach(question => {
    if (lowerMessage.includes(question)) {
      context += `\n${faq[question]}\n`;
    }
  });
  
  // Add service information
  if (lowerMessage.match(/(service|offer|provide|have)/)) {
    context += "\nServices Available:\n";
    Object.entries(services).forEach(([key, value]) => {
      context += `- ${key.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}: ${value}\n`;
    });
  }
  
  return context || "Iron Lady offers comprehensive fitness and wellness programs designed to empower women through strength training, mobility work, and holistic wellness approaches.";
}

module.exports = {
  programs,
  services,
  faq,
  detectIntent,
  getKnowledgeBaseContext
};
