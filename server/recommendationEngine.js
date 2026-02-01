const { programs } = require('./knowledgeBase');

/**
 * Get personalized program recommendations based on user goals and preferences
 */
function getProgramRecommendations(userGoals = [], fitnessLevel = 'beginner', preferences = {}) {
  const scoredPrograms = [];
  
  // Score each program based on user goals
  Object.entries(programs).forEach(([key, program]) => {
    let score = 0;
    
    // Match goals
    userGoals.forEach(goal => {
      if (program.goals.includes(goal)) {
        score += 3;
      }
    });
    
    // Match fitness level
    if (program.level === fitnessLevel) {
      score += 5;
    } else if (program.level.includes(fitnessLevel) || fitnessLevel === 'all-levels') {
      score += 3;
    } else if (program.level === 'all-levels') {
      score += 2;
    }
    
    // Preferences
    if (preferences.online && key === 'online_coaching') {
      score += 2;
    }
    if (preferences.nutrition && (key === 'nutrition_coaching' || key === 'elite_performance')) {
      score += 2;
    }
    if (preferences.group && key !== 'personal_training') {
      score += 1;
    }
    
    scoredPrograms.push({
      ...program,
      key,
      score,
      matchReasons: generateMatchReasons(program, userGoals, fitnessLevel)
    });
  });
  
  // Sort by score and return top 3
  return scoredPrograms
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(program => ({
      name: program.name,
      description: program.description,
      duration: program.duration,
      frequency: program.frequency,
      level: program.level,
      features: program.features,
      matchReasons: program.matchReasons,
      matchScore: program.score
    }));
}

/**
 * Generate reasons why a program matches the user
 */
function generateMatchReasons(program, userGoals, fitnessLevel) {
  const reasons = [];
  
  if (program.goals.some(goal => userGoals.includes(goal))) {
    reasons.push(`Aligns with your ${userGoals.filter(g => program.goals.includes(g)).join(' and ')} goals`);
  }
  
  if (program.level === fitnessLevel || program.level === 'all-levels') {
    reasons.push(`Perfect for ${fitnessLevel} level`);
  }
  
  if (program.features.length > 0) {
    reasons.push(`Includes ${program.features[0]}`);
  }
  
  return reasons.length > 0 ? reasons : ['Comprehensive program designed for your needs'];
}

module.exports = { getProgramRecommendations };
