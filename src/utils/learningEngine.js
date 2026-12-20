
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

export function analyseTopicPerformance(topicPerformance = []) {
  const validTopics = topicPerformance
    .filter(
      (item) =>
        item &&
        typeof item.topic === 'string' &&
        Number.isFinite(item.attempted) &&
        Number.isFinite(item.correct) &&
        item.attempted > 0 &&
        item.correct >= 0 &&
        item.correct <= item.attempted
    )
    .map((item) => ({
      ...item,
      accuracy: Math.round(
        (item.correct / item.attempted) * 100
      ),
    }))

  return {
    weakTopics: validTopics.filter(
      (item) => item.attempted >= 2 && item.accuracy < 60
    ),

    developingTopics: validTopics.filter(
      (item) =>
        item.attempted >= 2 &&
        item.accuracy >= 60 &&
        item.accuracy < 80
    ),

    strongTopics: validTopics.filter(
      (item) => item.attempted >= 2 && item.accuracy >= 80
    ),

    insufficientData: validTopics.filter(
      (item) => item.attempted < 2
    ),
  }
}

export function buildLearningContext({
  classLevel,
  topicPerformance = [],
  aqi = null,
  temperature = null,
}) {
  const profile = getLearningProfile(classLevel)
  const analysis = analyseTopicPerformance(topicPerformance)

  return {
    student: {
      classLevel: String(classLevel || '9'),
      learningLevel: profile.level,
      explanationStyle: profile.explanationStyle,
      vocabulary: profile.vocabulary,
      scienceDepth: profile.scienceDepth,
      exampleStyle: profile.exampleStyle,
      recommendationStyle: profile.recommendationStyle,
    },

    performance: {
      weakTopics: analysis.weakTopics,
      developingTopics: analysis.developingTopics,
      strongTopics: analysis.strongTopics,
      insufficientData: analysis.insufficientData,
    },

    availableScientificData: {
      airQuality: aqi,
      globalTemperature: temperature,
    },
  }
}

export function buildLearningPrompt() {
  return [
    'Create a personalised daily science learning plan for this EcoCosmos student.',
    '',
    'Include:',
    '1. One interesting daily science discovery or concept.',
    '2. Three personalised topics to explore next.',
    '3. A short explanation of why each topic is recommended.',
    '4. One practical learning activity.',
    '',
    'Personalisation rules:',
    '- Adapt vocabulary, depth and examples to the student class.',
    '- Prioritise weak topics without ignoring curiosity and strengths.',
    '- Do not label topics weak when there is insufficient quiz data.',
    '- Never invent quiz scores or scientific observations.',
    '- Use supplied AQI and temperature observations only when available.',
    '- Clearly distinguish measured/modelled observations from scientific explanations.',
    '- Do not describe an educational concept as a live event or discovery.',
    '- If there is insufficient performance data, provide general class-appropriate recommendations.',
    '- Keep the response concise, useful and scientifically accurate.',
  ].join('\n')
}
