
const LEARNING_PROFILES = {
  5: {
    level: 'Foundation',
    explanationStyle: 'Short sentences with simple everyday examples.',
    vocabulary: 'Use familiar words and explain scientific terms.',
    scienceDepth: 'Basic scientific concepts and observations.',
    exampleStyle: 'Relate science to daily life.',
    quizDifficulty: 'Easy',
    dataGuidance: 'Focus on what the numbers show using simple comparisons.',
    recommendationStyle: 'Suggest curiosity-building activities and discoveries.',
  },

  9: {
    level: 'Intermediate',
    explanationStyle: 'Clear explanations with cause-and-effect reasoning.',
    vocabulary: 'Introduce scientific terminology with definitions.',
    scienceDepth: 'Explain mechanisms, relationships and scientific principles.',
    exampleStyle: 'Use practical examples and comparisons.',
    quizDifficulty: 'Medium',
    dataGuidance: 'Interpret trends, compare values and identify relationships.',
    recommendationStyle: 'Suggest concept-building topics and data exploration.',
  },

  11: {
    level: 'Advanced',
    explanationStyle: 'Detailed explanations with scientific reasoning.',
    vocabulary: 'Use appropriate scientific terminology.',
    scienceDepth: 'Explore mechanisms, principles and interdisciplinary connections.',
    exampleStyle: 'Use analytical, mathematical and real-world examples.',
    quizDifficulty: 'Hard',
    dataGuidance: 'Analyse trends, anomalies, units and quantitative relationships.',
    recommendationStyle: 'Suggest deeper investigations and analytical challenges.',
  },
}

export function getLearningProfile(classLevel) {
  return LEARNING_PROFILES[classLevel] || LEARNING_PROFILES[9]
}

export function getAdaptiveContent(classLevel, content) {
  const selectedContent = content[classLevel] ?? content.default

  if (selectedContent === undefined) {
    return ''
  }

  return selectedContent
}
